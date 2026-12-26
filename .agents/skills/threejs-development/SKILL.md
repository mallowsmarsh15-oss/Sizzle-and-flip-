---
name: threejs-development
description: "Implement, debug and optimize the Sizzle & Flip V3 Three.js/WebGL scene, renderer, camera, GLB assets, static hosting, quality tiers and resource lifecycle."
---

# Three.js development
- Read scoped AGENTS.md and ARCHITECTURE.md. Verify official documentation against the selected release; pin core/addons to one version and retain license. Use relative URLs compatible with /Version-3/; no backend, floating CDN versions, or mandatory paid services.
- First establish an untextured playable greybox: camera and light, ground/counter, target, sausage proxy. Create a single renderer and single RAF lifecycle; feed simulation snapshots into visual nodes. Keep camera and input mapping stable during active play. Handle resize with actual CSS dimensions and camera projection; apply capped DPR, not raw devicePixelRatio.
- Separate scene factories from render loop. Load models asynchronously with progress and failure handlers; use proxy geometry until optional assets arrive. Check units, pivots, axes, texture color spaces and transforms; do not use GLB geometry to infer collisions. Inspect V2 bundled inspector only as read-only reference, and verify reuse permissions.
- Keep resources bounded: instance repeating tiles, pool weather/particles, avoid allocation in RAF, dispose replacement geometries/materials/textures only when no longer shared. Handle context loss visibly and recover or reload safely. Pause on visibilitychange and reset elapsed time on resume. No hidden overlay intercepting inputs.
- Profile renderer.info and frame times before increasing texture size, shadows, transparency or post-processing. Low tier reduces resolution/shadows/rain first; simulation is identical. Feature-detect WebGL2 and show an actionable fallback when absent.
- Test relative asset paths on HTTP server and deployed Pages, render screenshots, menu-to-launch flow and resize. Use TESTING.md; report actual evidence, untested iPad behavior, and tradeoffs. Do not edit V1/V2.
