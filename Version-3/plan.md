# Sizzle & Flip V3 — Development plan

Status: foundation only; no playable V3 implementation yet.

## Vision
An original, cinematic cooking game: a warm, inhabited kitchen viewed like a short film, contrasting interior tungsten light with a rainy blue-grey exterior. Aim for convincing surfaces and atmosphere over expensive effects. Preserve the familiar flip-and-land challenge in a fully 3D presentation with a 2D simulation. Target iPad Safari on HTTPS GitHub Pages, with desktop mouse support.

## Creative brief
- Red and dark red ceramic tiles (starting colors #eb0000 and #4b0000; adjust lighting/material response without losing the palette), grout and restrained gloss; tiles end at the countertop.
- Light beige reflective marble, believable scale and restrained veining; potted herbs on the counter with contact shadows.
- Detailed original pan and sausage, readable launch area and unobstructed landing target.
- Rain beyond the window and separate droplets running down glass; gentle exterior movement, steam, rain ambience, landing/skid sparks and synchronized sizzle. Avoid distracting the player.
- Keep the game responsive and clear; retain useful commentary and progression from V2 unless owner explicitly changes them.
- Initial art direction: rainy evening, cinematic stylized realism, fixed gameplay framing. Exact realism level, optional camera movement, weather progression and any changes to existing progression are owner review decisions.

## Milestones and exit gates
- [x] M0: repository documentation and seven scoped original skills added.
- [ ] M1: audit V1/V2 launch physics and features; record baseline input/trajectory/outcome traces; write deterministic simulation tests. Choose pinned Three.js version and its license notice. No new assets required.
- [ ] M2: single greybox scene with original blocks, fixed camera, playable round, menu/start/retry and touch drag/swipe; pass physics parity and interaction gates before improving visuals.
- [ ] M3: one proof-of-quality kitchen, tiles, countertop, window, plant, pan and sausage. Use approved original or licensed assets; capture matched camera screenshots and verify material readability.
- [ ] M4: lighting and weather, opt-in audio via user gesture, sparks and sizzle from shared collision event. Quality controls and pause/resume.
- [ ] M5: test on desktop and physical iPad Safari; tune performance until the agreed gates pass; owner reviews art direction and playability.
- [ ] M6: only after pilot approval, port and validate 100-round progression, collection/skins and other V2 features selected by owner; preserve commentary and increasing difficulty; add varied weather when agreed. Do not claim feature parity until tested.
- [ ] M7: release candidate at Version-3/index.html on existing GitHub Pages; confirm correct case-sensitive path and test V1/V2 remain separate.

## Acceptance criteria
One pilot round: start, launch, hit or miss, clear/retry and return to menu with no uncaught errors; no accidental page scroll during launch, no hidden overlay blocking controls. Preserve V2 baseline launch values and outcome tolerances per TESTING.md. Rain and glass droplets visibly distinct, visual effects never modify collisions, coherent light and grounded props. Target sustained 30 FPS minimum on the owner's iPad, 60 FPS stretch goal, initial transfer budget 8 MiB compressed and interactive within 5 seconds on defined test connection; revise only with data and owner approval. Sizzle starts from the same simulation event as sparks (target <=100 ms audible delay when audio unlocked).

## Owner review cadence
At each milestone show a playable link where applicable, a screenshot or short recording, what changed, evidence for tests and one specific decision. Stop before expanding complexity if the previous gate fails. Keep a known-good commit for rollback. See TESTING.md for exact metrics.
