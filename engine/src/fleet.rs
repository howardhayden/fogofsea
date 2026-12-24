//! Presentation-space clearance for large fleets. Keep the browser's own
//! Math.hypot rounding by returning a short list of possible minimizers.
//! No objects move in the source roster and no heap storage escapes a call.
use std::cell::RefCell;

const LIMIT: usize = 4096; // 3,069 units in a fully populated save
const LEAF: usize = 8;
const SLOTS: usize = 8;
type Point = [f64; 4]; // x, y, z, original radius

#[derive(Clone, Copy, Default)]
struct Node {
    low: [f64; 3],
    high: [f64; 3],
    radius: f64,
    axis: usize,
}

struct Fleet {
    points: [Point; LIMIT],
    order: [u16; LIMIT],
    // Median splits ensure at most log2(LIMIT / LEAF) levels below root.
    nodes: [Node; 2 * LIMIT / LEAF],
    candidates: [[u16; SLOTS]; LIMIT],
}

thread_local! {
    static FLEET: RefCell<Fleet> = const { RefCell::new(Fleet {
        points: [[0.; 4]; LIMIT],
        order: [0; LIMIT],
        nodes: [Node { low: [0.; 3], high: [0.; 3], radius: 0., axis: 0 }; 2 * LIMIT / LEAF],
        candidates: [[0; SLOTS]; LIMIT],
    }) };
}

#[no_mangle]
pub extern "C" fn fleet_capacity() -> usize {
    LIMIT
}

#[no_mangle]
pub extern "C" fn fleet_slots() -> usize {
    SLOTS
}

#[no_mangle]
pub extern "C" fn fleet_buffer(slot: u32) -> *mut u8 {
    FLEET.with_borrow_mut(|f| match slot {
        0 => f.points.as_mut_ptr().cast(),
        1 => f.candidates.as_mut_ptr().cast(),
        _ => std::ptr::null_mut(),
    })
}

// One shared tree with the maximum radius of each subtree handles mixed
// hull sizes, different altitudes and same-height rings in the same walk.
fn build(points: &[Point], nodes: &mut [Node], at: usize, order: &mut [u16]) {
    let mut low = [f64::INFINITY; 3];
    let mut high = [f64::NEG_INFINITY; 3];
    let mut radius = 0.0_f64;
    for &index in order.iter() {
        let point = points[index as usize];
        for axis in 0..3 {
            low[axis] = low[axis].min(point[axis]);
            high[axis] = high[axis].max(point[axis]);
        }
        radius = radius.max(point[3]);
    }
    let mut axis = 0;
    for next in 1..3 {
        if high[next] - low[next] > high[axis] - low[axis] {
            axis = next;
        }
    }
    nodes[at] = Node {
        low,
        high,
        radius,
        axis,
    };
    if order.len() > LEAF {
        let mid = order.len() / 2;
        order.select_nth_unstable_by(mid, |&a, &b| {
            points[a as usize][axis].total_cmp(&points[b as usize][axis])
        });
        let (left, right) = order.split_at_mut(mid);
        build(points, nodes, 2 * at, left);
        build(points, nodes, 2 * at + 1, right);
    }
}

// Only widen the search. A relative margin well above f64 rounding for
// bounded scene coordinates plus an absolute floor retains very close
// neighbors, including coincident centers. It never changes a final scale.
#[inline]
fn padded(value: f64) -> f64 {
    value * (1. + 1e-12) + 1e-24
}

#[inline]
fn square(value: f64) -> f64 {
    value * value
}

struct Search {
    best: f64,
    indices: [u16; SLOTS],
    count: usize,
    visited: usize,
}

impl Fleet {
    fn visit(&self, i: usize, search: &mut Search, at: usize, order: &[u16]) {
        let p = self.points[i];
        let node = &self.nodes[at];
        let mut gap = 0.;
        for axis in 0..3 {
            gap += square(
                (node.low[axis] - p[axis])
                    .max(p[axis] - node.high[axis])
                    .max(0.),
            );
        }
        if gap > padded(search.best) * square((p[3] + node.radius) * 1.08) {
            return;
        }
        if order.len() > LEAF {
            let (left, right) = order.split_at(order.len() / 2);
            if p[node.axis] < self.points[right[0] as usize][node.axis] {
                self.visit(i, search, at * 2, left);
                self.visit(i, search, at * 2 + 1, right);
            } else {
                self.visit(i, search, at * 2 + 1, right);
                self.visit(i, search, at * 2, left);
            }
            return;
        }
        search.visited += order.len();
        for &index in order {
            if index as usize == i {
                continue;
            }
            let q = self.points[index as usize];
            let d2 = square(p[0] - q[0]) + square(p[1] - q[1]) + square(p[2] - q[2]);
            let ratio = d2 / square((p[3] + q[3]) * 1.08);
            if ratio <= padded(search.best) {
                if padded(ratio) < search.best {
                    search.count = 0;
                }
                search.best = search.best.min(ratio);
                if search.count < SLOTS {
                    search.indices[search.count] = index + 1; // zero terminates a short row
                }
                search.count += 1;
            }
        }
    }

    fn fit(&mut self, count: usize) -> usize {
        for (i, p) in self.points[..count].iter().enumerate() {
            if !p[..3].iter().all(|v| v.abs() <= 32.) || !(0.01..=16.).contains(&p[3]) {
                return 0;
            }
            self.order[i] = i as u16;
        }
        let order = &mut self.order[..count];
        build(&self.points, &mut self.nodes, 1, order);
        let mut visited = 0;
        for i in 0..count {
            let mut search = Search {
                best: 1.,
                indices: [0; SLOTS],
                count: 0,
                visited: 0,
            };
            self.visit(i, &mut search, 1, &self.order[..count]);
            if search.count > SLOTS {
                return 0; // too many ties: repeat the unchanged plan on the portable path
            }
            search.indices[search.count..].fill(0);
            self.candidates[i] = search.indices;
            visited += search.visited;
        }
        visited
    }
}

/// Number of leaf records visited, or zero when no candidate rows are usable.
#[no_mangle]
pub extern "C" fn fleet_clearance(count: usize) -> usize {
    if !(2..=LIMIT).contains(&count) {
        return 0;
    }
    FLEET.with_borrow_mut(|f| f.fit(count))
}
