# How a voyage gets its sky

**Sea trials → Stars → Sky painting → New sky** generates a fresh system and chart. New sessions draw two independent 32-bit values locally. Both random streams contribute to planet and nebula generation. Both players in a match use its seed. Time of day, date, camera, weather, palette and position change the observation. They cannot replace a world, move a moon to a better bearing or remove a track because it is out of view. A new session can show a different sky for the same campaign scenario.

## Clouds and starlight

The star batch has room for 3,072 foreground stars and 12,288 disc lights. Its star count is a rendering budget. Each chart generates 12–30 molecular clouds, with different locations, densities, knots, ages and stellar populations. Cloud mass and turbulence determine collapse conditions. Newly formed stars supply a finite radiation budget. Dust attenuates only light behind it. The paint renderer receives this sky's irradiance map.

The cloud evaluator in [nebulaAudit.ts](../app/nebulaAudit.ts) reconstructs mass, thermal and binding energy, collapse time, photon balance and dust depth. It checks that each region fits in its environment. These snapshots approximate star formation and ionization balance. Animated paint and false colors remain artistic treatments. The game does not integrate a hydrodynamic fluid over millions of years.

## Worlds and navigation

The system generator draws stellar properties, inner and outer planetary tracks, a temperate host orbit, satellites and optional rings. The player stands on a synchronously rotating ocean moon. A different moon provides the lunar bearing. Distant planets appear as unresolved points. The Sun and Moon use enlarged faceted discs, with physical angular sizes for eclipse tests. The sky's brightness, shadows, reflections, phases and masks use shared positions. Dawn and dusk seek a low Sun when the local horizon allows it. The lunar controls seek the closest observable phase over 120 local nights.

[Orbit validation](../app/orbitAudit.ts) recomputes masses, periods, ring and spin limits, Roche and Hill limits, separation and tidal margins. Conservative exclusions cover near-resonant period ratios and a buffer beyond the Roche limit. Some physically stable resonances are intentionally outside the sample. For mature moons, the generator limits eccentricity to keep estimated tidal heating below 3 W/m² for low-density satellites and 50 W/m² for denser ones. These are sampling choices. The auditor reconstructs the heat from orbital frequency and checks the navigation moon too. [Ocean screening](../app/oceanClimate.ts) tests an approximate atmospheric and thermal budget. [Numerical integration](../app/orbitStability.ts) checks the short satellite and slower planetary timescales separately. A rejected configuration is resampled. There is no stock fallback. [Projection checks](../app/skySystem.ts) verify the observer, sidereal transform and parallax against the accepted tracks.

Rendering uses analytic orbital positions at absolute time. The numerical solver runs during generation. It screens for near-term instabilities and energy errors. A finite integration and approximate climate cannot establish geological stability, liquid water at every location or biological habitability.

## Repeating the checks

Run `node --import tsx scripts/verify-skies.mts` to generate 50,000 voyage samples, check 10,000 cloud populations and integrate 512 systems for 1,024 of the shortest periods on each timescale. This offline sweep also checks for repeated parameter tuples. No finite seed space guarantees uniqueness.

Run `npm run check` for the local suite and `npm run test:browser` for browser coverage. Targeted cases include the tests for nebulae, sky-system, orbit-audit, orbit-stability, orbital-motion, orbit-light and vista-comet. The starfield browser tests check the resulting pixels, size distribution and native facets.
