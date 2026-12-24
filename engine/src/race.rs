//! Six ships contest three channels on a single shared, deterministic 10 Hz clock.
//! The caller supplies the current state so separate matches never share game data.
const WATCH: u32 = 300;
const END: u32 = WATCH * 6;
const SPEED: [f64; 3] = [1.0 / 34.0, 1.0 / 48.0, 1.0 / 62.0];

fn simulate(
    seed: u32,
    tick: u32,
    target: u32,
    mut points: [u32; 2],
    orders: u32,
    mut positions: [f64; 6],
) -> Option<[f64; 8]> {
    if seed == 0
        || tick > target
        || target > END
        || orders >> 12 != 0
        || points[0].checked_add(points[1])? > 4 * tick
    {
        return None;
    }
    let mut lanes = [0; 6];
    for (i, lane) in lanes.iter_mut().enumerate() {
        *lane = ((orders >> (2 * i)) & 3) as usize;
        if *lane > 2 || !(0.0..=2.0).contains(&positions[i]) {
            return None;
        }
    }
    let direction = 1 + ((seed >> 3) % 2);
    for t in tick..target {
        let priority = (seed % 3 + direction * (t / WATCH)) % 3;
        let mut margins = [0i32; 3];
        for (i, position) in positions.iter_mut().enumerate() {
            let lane = lanes[i];
            let delta = lane as f64 - *position;
            let step = SPEED[i % 3];
            // Snap exactly on station. A ship crossing an intermediate lane
            // never contributes to control there.
            if delta.abs() <= step + 1e-12 {
                *position = lane as f64;
                margins[lane] += if i < 3 { 1 } else { -1 };
            } else {
                *position += step.copysign(delta);
            }
        }
        for (lane, margin) in margins.into_iter().enumerate() {
            if margin != 0 {
                points[usize::from(margin < 0)] += if lane as u32 == priority { 2 } else { 1 };
            }
        }
    }
    let mut result = [0.0; 8];
    result[0] = points[0] as f64;
    result[1] = points[1] as f64;
    result[2..].copy_from_slice(&positions);
    Some(result)
}

#[no_mangle]
pub extern "C" fn race_score(points: u32) -> u32 {
    let per_percent = END * 4 / 100;
    (points.min(4 * END) + per_percent / 2) / per_percent
}

// Fixed output block of two totals and six positions, read by the caller
// before its next invocation. A zero pointer denotes invalid input.
#[cfg(target_arch = "wasm32")]
#[no_mangle]
pub extern "C" fn race_advance(
    seed: u32,
    tick: u32,
    target: u32,
    blue: u32,
    gold: u32,
    orders: u32,
    p0: f64,
    p1: f64,
    p2: f64,
    p3: f64,
    p4: f64,
    p5: f64,
) -> *const f64 {
    static mut RESULT: [f64; 8] = [0.0; 8];
    let Some(values) = simulate(
        seed,
        tick,
        target,
        [blue, gold],
        orders,
        [p0, p1, p2, p3, p4, p5],
    ) else {
        return std::ptr::null();
    };
    let ptr = std::ptr::addr_of_mut!(RESULT);
    // SAFETY: private to this single-threaded wasm instance. There are no
    // imports, callbacks or borrowed Rust references into the output block.
    unsafe { ptr.write(values) };
    ptr.cast()
}

#[cfg(test)]
mod tests {
    use super::*;
    const INITIAL: [f64; 6] = [0., 1., 2., 0., 1., 2.];
    const NORTH_FRIGATE: u32 = 0b10_01_00_10_00_00;
    #[test]
    fn frigate_arrival_and_watch_change() {
        for (target, totals) in [
            (47, [0., 47.]),
            (48, [2., 48.]),
            (300, [506., 300.]),
            (301, [507., 302.]),
        ] {
            let r = simulate(3, 0, target, [0, 0], NORTH_FRIGATE, INITIAL).unwrap();
            assert_eq!(r[..2], totals);
        }
    }
    #[test]
    fn invalid_batches_and_score_rounding() {
        assert!(simulate(1, 0, END + 1, [0, 0], 0, INITIAL).is_none());
        assert!(simulate(1, 0, 1, [u32::MAX, 1], 0, INITIAL).is_none());
        assert!(simulate(1, 0, 1, [0, 0], 3, INITIAL).is_none());
        assert!(simulate(1, 0, 1, [0, 0], 0, [f64::NAN; 6]).is_none());
        assert_eq!(race_score(35), 0);
        assert_eq!(race_score(36), 1);
        assert_eq!(race_score(3599), race_score(3601));
        assert_eq!(race_score(4 * END), 100);
    }
}
