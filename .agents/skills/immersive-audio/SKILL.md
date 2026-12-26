---
name: immersive-audio
description: "Design and implement original or licensed rainfall, cooking sizzle, impacts, ambient environmental SFX, synchronization, mute controls and Safari Web Audio lifecycle in Sizzle & Flip V3."
---

# Immersive audio
- Identify independent buses ambience, effects and master. Prefer original generated/recorded or explicitly authorized sounds; log rights and provenance for every file. Do not obtain protected music. No music by default for rainy pilot; use non-musical environmental textures.
- Unlock/create AudioContext only after a real user gesture; resume suspended context and catch rejection. Start one rain loop with smooth gain ramp; avoid creating duplicates after navigation or retry. Provide persistent V3-only mute/volume; set gains conservatively, avoid clipping and abrupt on/off.
- Subscribe to simulation events rather than polling render frames. On skid event, trigger sizzle alongside the same spark event ID and timestamp, rate-limit as baseline requires. Landing thump and UI feedback should not mask weather; use filtered/noise-based or authorized samples. Fade sizzle on reset, win/fail, leaving screen, visibility change and mute; clean up sources.
- Prefer short seamless loops, lightweight local assets, no huge uncompressed recordings. Decouple sound load failure from controls and simulation. Catch decode/fetch failures; silent gameplay remains playable.
- Test first tap, mute/unmute, 10 skid events, retries, background/resume, speaker and headphones if available. Log event-to-audio start and test audible latency separately if measurable (target <=100 ms unlocked). Listen for loop seam, stuck nodes, double effects and clipping. Mark physical iPad audio unverified until tested.
