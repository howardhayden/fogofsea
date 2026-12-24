//! Version-two turn resolution. Keep the order of the two conditional mixtures:
//! the unrounded intermediate rows are themselves part of portable replays.
const COMPONENTS: usize = 5;
const GROUPS: [std::ops::Range<usize>; 2] = [0..3, 3..5];

// The fixed-size return area is read synchronously by decisionEngine.ts.
// Component: low, high, chance, success, partial, failure, influence, group weight.
// Group: success, partial, failure, outer weight.
// Turn: low, high, chance, success, partial, failure, result code (0/1/2).
#[repr(C)]
#[derive(Default)]
struct Report {
    components: [[f64; 8]; COMPONENTS],
    groups: [[f64; 4]; 2],
    turn: [f64; 7],
}

const _: () = assert!(std::mem::size_of::<Report>() == 55 * 8);

fn bounds(center: f64) -> (f64, f64) {
    ((center - 9.0).max(1.0), (center + 9.0).min(99.0))
}

// The web resolver rounds a percentage to ten decimal places, then to
// an integer. Test its distance to the exact half bin so multiplying by
// 10^10 cannot flip a value just below the decimal rounding boundary.
fn draw_boundary(probability: f64) -> f64 {
    let percent = probability * 100.0;
    let whole = percent.floor();
    if (whole + 0.5) - percent <= 5e-11 {
        whole + 1.0
    } else {
        whole
    }
}

fn resolve(
    mut scores: [f64; COMPONENTS],
    weights: [f64; COMPONENTS],
    pressure: f64,
    bias: f64,
    draw: f64,
) -> Option<Report> {
    if !scores.iter().all(|x| (0.0..=100.0).contains(x))
        || !weights.iter().all(|x| (f64::EPSILON..=100.0).contains(x))
        || !pressure.is_finite()
        || !bias.is_finite()
        || !(1.0..=100.0).contains(&draw)
        || draw.trunc() != draw
    {
        return None;
    }

    scores[1] -= pressure;
    scores[3] -= pressure;
    let mut report = Report::default();
    let total = weights.iter().sum::<f64>();
    for (i, row) in report.components.iter_mut().enumerate() {
        let center = (scores[i] - bias).round().clamp(1.0, 99.0);
        let (low, high) = bounds(center);
        let chance = ((low + high) * 0.5).round();
        let success = chance / 100.0;
        let partial = (100.0 - chance).min(12.0) / 100.0;
        *row = [
            low,
            high,
            chance,
            success,
            partial,
            (1.0 - success - partial).max(0.0),
            weights[i] / total,
            0.0,
        ];
    }

    // Normalize the component influences again within each group. Do not
    // cancel the divisors algebraically: the saved f64 values must agree.
    for (i, range) in GROUPS.into_iter().enumerate() {
        let rows = &mut report.components[range];
        let mass = rows.iter().map(|row| row[6]).sum::<f64>();
        let mut success = 0.0;
        let mut partial = 0.0;
        for row in rows {
            row[7] = row[6] / mass;
            success += row[3] * row[7];
            partial += row[4] * row[7];
        }
        report.groups[i] = [success, partial, (1.0 - success - partial).max(0.0), mass];
    }

    let mass = report.groups[0][3] + report.groups[1][3];
    let mut success = 0.0;
    let mut partial = 0.0;
    for group in &mut report.groups {
        group[3] /= mass;
        success += group[0] * group[3];
        partial += group[1] * group[3];
    }
    // Only the outer row consumes the committed draw. Round cumulative
    // endpoints so exactly 100 draw bins are distributed among the outcomes.
    let first = draw_boundary(success);
    let second = draw_boundary(success + partial);
    let (low, high) = bounds(first);
    let result = if draw <= first {
        0.0
    } else if draw <= second {
        1.0
    } else {
        2.0
    };
    report.turn = [
        low,
        high,
        first,
        first / 100.0,
        (second - first) / 100.0,
        (100.0 - second) / 100.0,
        result,
    ];
    Some(report)
}

// One host call and no allocator traffic per turn. WebAssembly has a
// private memory per instance, and this function cannot call out to JS.
#[cfg(target_arch = "wasm32")]
#[no_mangle]
pub extern "C" fn decision_resolve(
    contact: f64,
    task: f64,
    environment: f64,
    coordination: f64,
    sustainment: f64,
    wc: f64,
    wt: f64,
    we: f64,
    wo: f64,
    ws: f64,
    pressure: f64,
    bias: f64,
    draw: f64,
) -> *const f64 {
    static mut RESULT: std::mem::MaybeUninit<Report> = std::mem::MaybeUninit::uninit();
    match resolve(
        [contact, task, environment, coordination, sustainment],
        [wc, wt, we, wo, ws],
        pressure,
        bias,
        draw,
    ) {
        Some(report) => {
            let slot = std::ptr::addr_of_mut!(RESULT).cast::<Report>();
            // SAFETY: the slot is suitably sized and aligned, lives for the
            // instance lifetime and cannot be accessed concurrently.
            unsafe { slot.write(report) };
            slot.cast()
        }
        None => std::ptr::null(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn committed_draw_bins() {
        let mut counts = [0; 3];
        for draw in 1..=100 {
            let report = resolve(
                [40.0, 60.0, 80.0, 20.0, 90.0],
                [1.0, 2.0, 3.0, 4.0, 5.0],
                0.0,
                0.0,
                f64::from(draw),
            )
            .unwrap();
            assert_eq!(report.turn[3..6], [0.62, 0.11, 0.27]);
            counts[report.turn[6] as usize] += 1;
        }
        assert_eq!(counts, [62, 11, 27]);
    }

    #[test]
    fn decimal_thresholds() {
        assert_eq!(draw_boundary(0.425 - 4.9e-13), 43.0);
        assert_eq!(draw_boundary(0.425 - 5.1e-13), 42.0);
        assert_eq!(draw_boundary(1.0), 100.0);
    }

    #[test]
    fn reject_unusable_rows_and_draws() {
        for w in [0.0, f64::NAN, f64::INFINITY, 101.0] {
            assert!(resolve([0.0; 5], [w; 5], 0.0, 0.0, 1.0).is_none());
        }
        for draw in [0.0, 1.1, 101.0, f64::NAN] {
            assert!(resolve([0.0; 5], [1.0; 5], 0.0, 0.0, draw).is_none());
        }
    }
}
