//! Frustum selection and stable gathering for the crystalline sky.
//!
//! The scene owns its source data. One fixed, single-threaded staging area
//! serves every view, avoiding both per-frame allocation and leaked handles
//! when an interrupted scene is abandoned. No WebAssembly references cross
//! the call boundary. Only plain numeric arrays are visible to the caller.
use std::cell::RefCell;

const LIMIT: usize = 15_360;
const PLANE_COUNT: usize = 6;
const WIDTHS: [usize; 6] = [16, 3, 4, 4, 1, 4];

struct Sky {
    // Structure-of-arrays layout permits two f64 centers per SIMD register.
    envelope: [[f64; LIMIT]; 4],
    planes: [[f64; 4]; PLANE_COUNT],
    visible: [u32; LIMIT],
    source: [f32; LIMIT * 32],
    upload: [f32; LIMIT * 16],
    count: usize,
    total: usize,
}

thread_local! {
    static SKY: RefCell<Sky> = const { RefCell::new(Sky {
        envelope: [[0.; LIMIT]; 4],
        planes: [[0.; 4]; PLANE_COUNT],
        visible: [0; LIMIT],
        source: [0.; LIMIT * 32],
        upload: [0.; LIMIT * 16],
        count: 0, total: 0,
    }) };
}

#[no_mangle]
pub extern "C" fn stars_capacity() -> usize {
    LIMIT
}

// Export the address of each buffer independently of Rust's field layout.
#[no_mangle]
pub extern "C" fn stars_buffer(buffer: u32) -> *mut u8 {
    SKY.with_borrow_mut(|s| match buffer {
        0 => s.envelope.as_mut_ptr().cast(),
        1 => s.planes.as_mut_ptr().cast(),
        2 => s.visible.as_mut_ptr().cast(),
        3 => s.source.as_mut_ptr().cast(),
        4 => s.upload.as_mut_ptr().cast(),
        _ => std::ptr::null_mut(),
    })
}

impl Sky {
    #[inline]
    fn point(&self, i: usize) -> bool {
        let [x, y, z, radius] = &self.envelope;
        !self
            .planes
            .iter()
            .any(|&[a, b, c, d]| a * x[i] + b * y[i] + c * z[i] + d < -radius[i])
    }

    // Preserve the original f64 comparison, including strict tangency.
    // Each unit is retained unless a plane proves it wholly outside.
    #[cfg(all(target_arch = "wasm32", target_feature = "simd128"))]
    #[inline(always)]
    fn pair(&self, i: usize) -> u32 {
        use std::arch::wasm32::*;
        // SAFETY: the caller visits only complete pairs below LIMIT.
        let [x, y, z, radius] = unsafe {
            self.envelope
                .each_ref()
                .map(|axis| v128_load(axis.as_ptr().add(i).cast()))
        };
        let threshold = f64x2_neg(radius);
        let mut rejected = i32x4_splat(0);
        for &[a, b, c, d] in &self.planes {
            let xy = f64x2_add(f64x2_mul(x, f64x2_splat(a)), f64x2_mul(y, f64x2_splat(b)));
            let xyz = f64x2_add(xy, f64x2_mul(z, f64x2_splat(c)));
            rejected = v128_or(
                rejected,
                f64x2_lt(f64x2_add(xyz, f64x2_splat(d)), threshold),
            );
        }
        3 ^ u32::from(i64x2_bitmask(rejected))
    }

    fn select(&mut self, total: usize, valid: bool) {
        self.total = total;
        let mut found = 0;
        let mut i = 0;
        if !valid {
            for (i, index) in self.visible[..total].iter_mut().enumerate() {
                *index = i as u32;
            }
            self.count = total;
            return;
        }

        #[cfg(all(target_arch = "wasm32", target_feature = "simd128"))]
        while i + 1 < total {
            let mask = self.pair(i);
            // First lane precedes the second even when both are admitted.
            // A rejected lane is overwritten before the prefix is consumed.
            self.visible[found] = i as u32;
            found += (mask & 1) as usize;
            self.visible[found] = (i + 1) as u32;
            found += (mask >> 1) as usize;
            i += 2;
        }
        while i < total {
            if self.point(i) {
                self.visible[found] = i as u32;
                found += 1;
            }
            i += 1;
        }
        self.count = found;
    }

    #[inline(always)]
    fn gather<const WIDTH: usize>(&mut self, offset: usize, first: usize, end: usize) {
        // Fixed widths make a matrix four vector moves. Copy original values
        // bit-for-bit, in the same order for every attribute of this batch.
        for (j, &index) in self.visible[first..end].iter().enumerate() {
            let from = offset + WIDTH * index as usize;
            let to = j * WIDTH;
            self.upload[to..to + WIDTH].copy_from_slice(&self.source[from..from + WIDTH]);
        }
    }
}

#[no_mangle]
pub extern "C" fn stars_select(total: usize, valid: bool) -> i32 {
    SKY.with_borrow_mut(|s| {
        if total > LIMIT {
            s.count = 0;
            return -1;
        }
        s.select(total, valid);
        s.count as i32
    })
}

#[no_mangle]
pub extern "C" fn stars_pack(attribute: usize, first: usize, end: usize) -> usize {
    SKY.with_borrow_mut(|s| {
        if first >= end || end > s.count || attribute >= WIDTHS.len() {
            return 0;
        }
        let offset = WIDTHS[..attribute].iter().sum::<usize>() * s.total;
        let width = WIDTHS[attribute];
        match width {
            16 => s.gather::<16>(offset, first, end),
            4 => s.gather::<4>(offset, first, end),
            3 => s.gather::<3>(offset, first, end),
            1 => s.gather::<1>(offset, first, end),
            _ => return 0,
        }
        width * (end - first)
    })
}
