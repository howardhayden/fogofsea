//! Browser engine. No imports, network, clock or ambient randomness.
//! The browser supplies typed state and owns the presentation clock.
#[cfg(any(target_arch = "wasm32", test))]
mod decision;
mod fleet;
mod ocean;
#[cfg(any(target_arch = "wasm32", test))]
mod race;
mod stars;

#[no_mangle]
pub extern "C" fn sea_abi() -> u32 {
    1
}
