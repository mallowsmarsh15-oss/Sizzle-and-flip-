# Version 3 — Test and acceptance gates

All targets below are initial proposed engineering budgets, not measured results. Foundation changes are documentation only; mark implementation tests pending until runnable. Record date, commit, exact device/browser/OS, orientation, quality, connection, results, evidence and blockers.

## A. Legacy and change safety (every commit)
- Compare changed paths to previous commit: only Version-3/ and explicitly authorized skill paths. Legacy V1/V2 file blobs and root AGENTS.md unchanged; existing V3 placeholder unchanged.
- Check asset provenance and third-party notices for each addition. Verify static URLs and exact filename case.
- No secrets, unapproved dependencies, unexpected console errors, or unrelated edits.

## B. Deterministic physics (M1 onward)
- Capture V2 baseline from pinned source with seed or deterministic inputs and recorded frame-dt sequence. Record start/end logical points, launch style, level, metal, target clock, velocity, center pose x/y/tilt, collisions and outcome/time. Exclude randomized score noise from trajectory comparisons unless seeded.
- At least 20 fixtures spanning swipe/slingshot, weak/strong, left/vertical, short drag under threshold, hit/miss, obstacles, moving pan, restart and settle. Record at equivalent simulation times; baseline vs new launch velocity <=0.1 logical units/s, center x/y <=2 logical units at each sampled time through first impact, tilt <=2 degrees, contact and win/fail timing within 1/60 s when matching frame sequence; same win/fail results for all fixtures. If a boundary case or timestep change fails, document it and get approval before changing feel. Verify render tier and weather cannot affect outcome.
- Check repeat gestures, pointercancel, second finger, drag outside surface, orientation resize, no duplicate win, exactly one intended collision sound/particle event; reset cancels stale timers. Test moving target, collisions and scoring/progression in expansion.

## C. Browser functional smoke
Test desktop Chromium and Safari/WebKit where accessible plus actual iPad Safari (emulation does not qualify).
- Fresh load; Start and Rounds; select accessible round; dismiss overlays; launch, miss, retry, land, next, exit, reload. Run at least 10 consecutive attempts and 3 retries without control lockups. Verify [hidden] and pointer event layering. Test portrait/landscape safe areas, mouse and touch, tap targets >=44 CSS px, no scrolling/zoom interference on gameplay surface; navigation remains accessible.
- Block assets or WebGL2, disable storage, mute/re-enable, background and resume, rotate during ready state, refresh; show graceful recovery/no corrupted saves.
- Verify V3 uses only its own storage prefix. If testing earlier versions, use isolated profile or do not modify existing player data.

## D. Visual and sound review
Capture same camera and quality for before/after screenshots. Check separate exterior rain vs glass droplets, window frame clipping, downward drop motion, no tiled texture stretching, metallic pan vs ceramic vs marble, contact shadows and readable silhouettes. Compare warm interior vs cool outdoors; avoid unreadable launch/target. Observe 60 seconds of running weather without clipping or popping. Respect reduced-motion and mute controls; avoid rapid full-screen flashes.
- Sound unlocks from real tap, no automatic audible playback before gesture; rain loops without obvious seam, no clipping, no stuck sizzle after retry/backgrounding. At 10 skid events confirm sparks and sizzle originate from same event, no double-play; measure event-to-audio start <=100 ms where measurable after unlock. Record if audible latency cannot be measured; do not claim it passed.

## E. Performance
On owner's real iPad Safari, 60-second warm run of rainy pilot (at least 10 launches) with frame-time instrumentation: median FPS >=30 and 95th-percentile frame time <=50 ms; stretch median >=60 FPS on capable hardware. Log sample count and quality tier. Initial compressed network transfer <=8 MiB and time to interactive <=5 s on a documented test connection (target 20 Mbps, ~50 ms RTT, cold cache); record actual network conditions. Test 10-minute active session and 10 resets with bounded object/particle counts, no WebGL context loss or progressive slowdown; compare renderer memory/resource counts before and after. Test low-quality fallback. Optimize effects before physics; report actual results and gaps.

## F. Release checklist
- [ ] All physics fixtures and navigation tests pass.
- [ ] Screenshots/recording reviewed; user approves pilot look.
- [ ] Physical iPad performance and audio verified.
- [ ] 100-round progression and selected legacy features tested for full release.
- [ ] GitHub Pages URL loads V3 and earlier game paths remain accessible; check deployment.
- [ ] Commit and rollback reference recorded.
