//! Water displacement for the colour, depth, shadow and wake paths.
//! A water surface caches the three crossing waves on its *actual* XY grid,
//! including the stretched horizon cells. Only the time phase changes per frame.
//! WebGL attributes remain host-owned. All writes below are to bounded module
//! storage, never through addresses supplied by the caller.

use std::cell::RefCell;

const SLOTS: usize = 4;
const POINTS: usize = 4096; // the 60-segment near mesh uses 61 × 61 points
const COMPONENTS: usize = 3;

struct Component {
    sine: [f64; POINTS],
    cosine: [f64; POINTS],
    speed: f64,
    steepness: f64,
    amplitude: f64,
}

impl Component {
    const EMPTY: Self = Self {
        sine: [0.; POINTS],
        cosine: [0.; POINTS],
        speed: 0.,
        steepness: 0.,
        amplitude: 0.,
    };

    fn add(&self, t: f64, out: &mut [f64]) {
        let (b, a) = (self.speed * t).sin_cos();
        let amp = self.amplitude;
        let steep = 0.36 * self.steepness;
        let lip = 0.22 * self.steepness;
        // This loop is deliberately planar, branch-free and amenable to
        // f64x2 vectorization. Round once, only after summing all components.
        for ((h, &x), &y) in out.iter_mut().zip(&self.sine).zip(&self.cosine) {
            let s = x * a - y * b;
            let c = y * a + x * b;
            let crest = if s > 0. { s } else { 0. };
            *h += amp * (s + steep * s * c + lip * (crest * crest * crest - 0.1875));
        }
    }
}

struct Surface {
    points: usize,
    count: usize,
    waves: [Component; COMPONENTS],
    // Keep the vertex array intact in the renderer for CPU picking.
    position: [f32; POINTS * 3],
    detail: [f32; POINTS],
    distance: [f32; POINTS],
}

impl Surface {
    const EMPTY: Self = Self {
        points: 0,
        count: 0,
        waves: [Component::EMPTY; COMPONENTS],
        position: [0.; POINTS * 3],
        detail: [0.; POINTS],
        distance: [0.; POINTS],
    };
}

struct Scratch {
    sum: [f64; POINTS],
    elevation: [f32; POINTS],
    surge: [f32; POINTS],
    color: [f32; POINTS * 3],
    index: [u32; POINTS * 6],
    vertices: [[f32; 3]; POINTS],
    normal: [[f32; 3]; POINTS],
}

thread_local! {
    static SURFACES: RefCell<[Surface; SLOTS]> = const { RefCell::new([Surface::EMPTY; SLOTS]) };
    static SCRATCH: RefCell<Scratch> = const { RefCell::new(Scratch {
        sum: [0.; POINTS], elevation: [0.; POINTS], surge: [0.; POINTS],
        color: [0.; POINTS*3], index: [0; POINTS*6], vertices: [[0.;3]; POINTS],
        normal: [[0.;3]; POINTS],
    }) };
}

#[no_mangle]
pub extern "C" fn ocean_buffer(kind: u32, slot: usize) -> usize {
    if slot >= SLOTS {
        return 0;
    }
    match kind {
        0 => SURFACES.with_borrow_mut(|s| s[slot].position.as_mut_ptr() as usize),
        1 => SURFACES.with_borrow_mut(|s| s[slot].detail.as_mut_ptr() as usize),
        _ => SCRATCH.with_borrow_mut(|w| match kind {
            2 => w.elevation.as_mut_ptr() as usize,
            3 => w.surge.as_mut_ptr() as usize,
            4 => w.color.as_mut_ptr() as usize,
            5 => w.index.as_mut_ptr() as usize,
            6 => w.vertices.as_mut_ptr() as usize,
            7 => w.normal.as_mut_ptr() as usize,
            _ => 0,
        }),
    }
}

#[no_mangle]
pub extern "C" fn ocean_begin(slot: usize, n: usize) -> u32 {
    if slot >= SLOTS || !(1..=POINTS).contains(&n) {
        return 0;
    }
    SURFACES.with_borrow_mut(|cache| {
        let g = &mut cache[slot];
        g.points = n;
        g.count = 0;
        for i in 0..n {
            g.distance[i] =
                (0.8 * g.position[3 * i] as f64 - 0.6 * g.position[3 * i + 1] as f64) as f32;
        }
    });
    1
}

#[no_mangle]
pub extern "C" fn ocean_wave(
    slot: usize,
    dx: f64,
    dy: f64,
    frequency: f64,
    phase: f64,
    speed: f64,
    steepness: f64,
    amplitude: f64,
) -> u32 {
    if slot >= SLOTS {
        return 0;
    }
    SURFACES.with_borrow_mut(|cache| {
        let g = &mut cache[slot];
        if g.points == 0 || g.count == COMPONENTS {
            return 0;
        }
        let wave = &mut g.waves[g.count];
        wave.speed = speed;
        wave.steepness = steepness;
        wave.amplitude = amplitude;
        for i in 0..g.points {
            let p = (g.position[3 * i] as f64 * dx + g.position[3 * i + 1] as f64 * dy) * frequency
                + phase;
            (wave.sine[i], wave.cosine[i]) = p.sin_cos();
        }
        g.count += 1;
        1
    })
}

fn surge(distance: f32, t: f64) -> f64 {
    let u = distance as f64 - (t - 11.) * 2.8;
    let envelope = 1f64.min(t / 2.).min((24. - t) / 2.);
    let bell = |d: f64, w: f64| (-d * d / (w * w)).exp();
    envelope
        * envelope
        * (3.3 * bell(u, if u > 0. { 3.6 } else { 7.5 })
            - 0.74 * bell(u - 6.1, 5.1)
            - 0.52 * bell(u + 11., 4.5)
            + 1.32 * bell(u + 16., 5.2))
}

#[no_mangle]
pub extern "C" fn ocean_step(
    slot: usize,
    elapsed: f64,
    surge_time: f64,
    flags: u32,
    inv: f64,
    red: f64,
    green: f64,
    blue: f64,
) -> u32 {
    if slot >= SLOTS {
        return 0;
    }
    SURFACES.with_borrow_mut(|cache| {
        SCRATCH.with_borrow_mut(|w| {
            let g = &mut cache[slot];
            let n = g.points;
            if n == 0 {
                return 0;
            }
            let sum = &mut w.sum[..n];
            sum.fill(0.);
            for wave in &g.waves[..g.count] {
                wave.add(elapsed, sum);
            }
            for (i, &value) in sum.iter().enumerate() {
                let fade = g.detail[i] as f64;
                let h = value * fade;
                let extra = if flags & 1 != 0 {
                    let rise = surge(g.distance[i], surge_time) * fade;
                    w.surge[i] = rise as f32;
                    rise
                } else {
                    0.
                };
                let height = (h + extra) as f32;
                w.elevation[i] = height;
                g.position[i * 3 + 2] = height;
                if flags & 2 != 0 {
                    let r = (h * inv).clamp(-1., 1.);
                    let cap = (r - 0.2).max(0.);
                    let shine = (r + 0.3).max(0.) * 0.085 + cap * cap * 0.25;
                    let shade = 1. + r.min(0.) * 0.26;
                    w.color[3 * i] = (red * shade + shine * 0.53) as f32;
                    w.color[3 * i + 1] = (green * shade + shine * 0.77) as f32;
                    w.color[3 * i + 2] = (blue * shade + shine * 0.87) as f32;
                }
            }
            1
        })
    })
}

// Match Three's indexed area-weighted normals, including rounding after
// each adjacent face contribution. No arrays or vectors escape the pass.
#[no_mangle]
pub extern "C" fn ocean_normals(n: usize, indices: usize) -> u32 {
    if n > POINTS || indices > 6 * POINTS || indices % 3 != 0 {
        return 0;
    }
    SCRATCH.with_borrow_mut(|w| {
        let dst = &mut w.normal[..n];
        let p = &w.vertices[..n];
        dst.fill([0.; 3]);
        for tri in w.index[..indices].chunks_exact(3) {
            let [a, b, c] = [tri[0] as usize, tri[1] as usize, tri[2] as usize];
            if a >= n || b >= n || c >= n {
                return 0;
            }
            let [ax, ay, az] = p[a].map(f64::from);
            let [bx, by, bz] = p[b].map(f64::from);
            let [cx, cy, cz] = p[c].map(f64::from);
            let (ax, ay, az) = (ax - bx, ay - by, az - bz);
            let (cx, cy, cz) = (cx - bx, cy - by, cz - bz);
            let (x, y, z) = (cy * az - cz * ay, cz * ax - cx * az, cx * ay - cy * ax);
            for i in [a, b, c] {
                let v = &mut dst[i];
                v[0] = (v[0] as f64 + x) as f32;
                v[1] = (v[1] as f64 + y) as f32;
                v[2] = (v[2] as f64 + z) as f32;
            }
        }
        for xyz in dst {
            let [x, y, z] = xyz.map(f64::from);
            let len = (x * x + y * y + z * z).sqrt();
            let inv = if len > 0. { 1. / len } else { 1. };
            xyz[0] = (x * inv) as f32;
            xyz[1] = (y * inv) as f32;
            xyz[2] = (z * inv) as f32;
        }
        1
    })
}

// The wind tile is invariant across camera, time and theme. Advance at most
// four harmonics per call so preparation can yield between chunks. A second
// caller resumes the same work, and the address is hidden until all four
// channels have been normalized.
const SIDE: usize = 256;
const TEXELS: usize = SIDE * SIDE;
const HARMONICS: usize = 64;

struct Spectrum {
    step: usize,
    sine: [f32; SIDE],
    fields: [[f32; 4]; TEXELS],
    pixels: [u8; TEXELS * 4],
}

thread_local! {
    static SPECTRUM: RefCell<Spectrum> = const { RefCell::new(Spectrum {
        step: 0, sine: [0.; SIDE], fields: [[0.; 4]; TEXELS], pixels: [0; TEXELS*4]
    }) };
}

impl Spectrum {
    fn accumulate(&mut self, harmonic: usize) {
        let i = harmonic as f64;
        let k = 5. * 7f64.powf((i * 0.754877666).fract());
        let angle = ((i * 0.569840296).fract() - 0.5) * 1.93;
        // JavaScript Math.round breaks half-way ties toward positive infinity.
        let round = |v: f64| (v + 0.5).floor() as i32;
        let kx = round(k * angle.cos());
        let ky = round(k * angle.sin());
        let phase = round(SIDE as f64 * (i * 0.414213562 * i).fract());
        let amplitude = 1. / k;
        let bend = (kx * kx + ky * ky) as f64;
        for (y, row) in self.fields.chunks_exact_mut(SIDE).enumerate() {
            let mut p = y as i32 * ky + phase;
            for texel in row {
                let h = self.sine[p as usize & (SIDE - 1)] as f64 * amplitude;
                let gradient =
                    self.sine[(p + SIDE as i32 / 4) as usize & (SIDE - 1)] as f64 * amplitude;
                texel[0] = (texel[0] as f64 + kx as f64 * gradient) as f32;
                texel[1] = (texel[1] as f64 + ky as f64 * gradient) as f32;
                texel[2] = (texel[2] as f64 + h) as f32;
                texel[3] = (texel[3] as f64 + bend * h) as f32;
                p += kx;
            }
        }
    }

    fn normalize(&mut self, channel: usize) {
        let mut power = 0.;
        for texel in &self.fields {
            let v = texel[channel] as f64;
            power += v * v;
        }
        let scale = 42. / (power / TEXELS as f64).sqrt();
        for (i, texel) in self.fields.iter().enumerate() {
            // Saturating float-to-u8 conversion matches the color clamp.
            self.pixels[4 * i + channel] = ((127.5 + texel[channel] as f64 * scale) + 0.5) as u8;
        }
    }
}

#[no_mangle]
pub extern "C" fn ocean_spectrum() -> usize {
    SPECTRUM.with_borrow_mut(|s| {
        if s.step == 0 {
            for i in 0..SIDE {
                s.sine[i] = (i as f64 * std::f64::consts::TAU / SIDE as f64).sin() as f32;
            }
        }
        if s.step < HARMONICS {
            for i in 1..=4 {
                s.accumulate(s.step + i);
            }
            s.step += 4;
        } else if s.step < HARMONICS + 4 {
            s.normalize(s.step - HARMONICS);
            s.step += 1;
        }
        if s.step == HARMONICS + 4 {
            s.pixels.as_ptr() as usize
        } else {
            0
        }
    })
}
