# Version 3 — Proposed technical architecture

## Existing repository baseline
V1 lives at /index.html; V2 at /Version-2/index.html and includes collection card PNGs, GLB models, inspector.js and a bundled Three.js inspector (inspect.min.js), plus separate V2 and Three.js license notices. Read-only baseline commit: 0e774447097c179311ff453e3c825ba6d6ed25f0. V3 starts with its existing placeholder file; do not overwrite it. V2 main game uses Canvas 2D; its 3D inspector is not yet a full 3D scene renderer.

## Proposed layout (future implementation; not created at foundation stage)
- index.html: semantic main menu, accessible DOM controls, status/error fallback, canvas mount.
- style.css: safe-area padding, responsive screen layout; [hidden] { display: none !important; }; touch-action: none on game interaction surface only.
- src/main.js: startup and dependency/asset loading, single RAF, pause/resume, error handling.
- src/game/{simulation,input,levels,progress}.js: pure logic, gesture mapping, original levels, versioned persistence.
- src/view/{scene,camera,materials,weather,effects,quality}.js: 3D renderer; sync from immutable simulation snapshots.
- src/audio.js: Web Audio or authorized SFX assets; event-driven playback; mute and gain.
- assets/{models,textures,audio}/, assets/PROVENANCE.md, third-party notices; vendor/ for pinned licensed dependency files if vendored.
- tests/: deterministic replay fixtures, state transition and input mapping tests; browser smoke checklist.

Use ES modules and static relative URLs, no secret tokens/backend. Choose supported WebGL2 Three.js version at M1 from official docs; pin it, keep core/addons same release and preserve its notice. Prefer local vendored or bundled runtime for stable Pages loads; do not use floating latest versions. Use a lightweight local HTTP server for testing, not file://. No build system unless justified. Handle unavailable WebGL2 with an actionable message, not a frozen screen.

## Simulation and renderer boundary
Reference V2 functions pointerDown/Move/Up, launch, target, update/stepGame, poseSausage, fail/win (approx lines 511–637 of baseline). Capture both gesture modes, level power, target movement, metal modifiers, gravity 950 logical units/s², damping, flex/rocking, obstacle impacts, floor and pan contact, settle checks; do not re-tune arbitrarily. V2 subdivides clamped frame dt toward 120 Hz; establish baseline using recorded dt sequences and test any proposed fixed step against traces before adoption. V1 is a secondary feel reference. Keep model in logical 2D coordinates, +x right/+y down; map through a documented scale to 3D x/y with inverted y, constant simulation-plane z. Visual models and deformation never define hit boundaries. Project pointer coordinates via viewport/camera mapping onto the same logical plane; verify with viewport tests rather than relying on raw pixels.
Input -> gesture intent -> simulation -> state/events -> renderer + audio/UI. Only simulation emits launch/contact/skid/win/fail. A shared event ID and timestamp drive sparks and sizzle once per intended emission. Visual interpolation may smooth poses but cannot alter state. Guard transitions, timers and repeated pointer events against double launch/win. Preserve existing retry behavior unless approved.

## Scene and resources
Camera fixed while launching and landing; optional owner-approved cinematic idle transitions only if interaction mapping is unchanged during play. Mesh geometry for counter, tiled wall, window, pan and food; lights with shadow budget and baked/static details where practical; PBR materials for readability. Use physically plausible material settings and color management but favor art direction. Use instancing, pooled particles, texture atlases or compression as justified. Separate rain exterior, glass droplets and steam with bounded counts. Cap pixel ratio (start 1.5, low tier 1.0); degrade rain/shadows/render resolution before simulation fidelity. Track renderer info, dispose resources and avoid repeated GPU uploads. Isolate storage keys with sizzleFlipV3 prefix and handle unavailable storage gracefully.

## Deployment and asset policy
Host under the exact Version-3/ path; local assets and links relative to that folder. Never alter other versions or repository-wide settings. Maintain provenance per asset: file path, original creator/source URL, acquisition date, license and commercial/redistribution permissions, modifications and attribution/notice location. For AI-generated content record provider and permitted use; only add after terms/permissions verified. No external protected music or unlicensed skill content. V2 original asset reuse needs confirmed rights; its Three.js notice covers library/addons only, not game art. Do not adopt a new license for the owner's project without permission.
