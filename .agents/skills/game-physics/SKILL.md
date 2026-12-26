---
name: game-physics
description: "Extract, preserve and regression-test Sizzle & Flip launch gestures, trajectory, collisions, bounce, flex, pan movement, settlement, scoring-related state and deterministic simulation during the 3D migration."
---

# Game physics
1. Read V3 ARCHITECTURE.md and TESTING.md. Use pinned V2 source as read-only baseline and V1 as secondary feel reference. Trace logical coordinates, pointer conversion, swipe/slingshot velocity clamps, level/pan modifiers, gravity, damping, substeps, obstacle response, contact, flex and settlement. Preserve behavior; do not replace with generic rigid-body physics just because rendering is 3D.
2. Capture baseline using a pure harness or controlled replay with recorded dt sequence, inputs, seed and level/metal/target phase. Store fixtures covering at least 20 cases as defined in TESTING.md. If extraction differs from source, first prove baseline equivalence; do not invent measured traces.
3. Extract simulation without DOM/renderer/audio dependencies. Convert 2D logical poses to 3D render coordinates with consistent axis signs, scale and plane. Convert inputs back from camera/viewport via the same mapping. Keep collision bounds in logical units. Maintain existing frame subdivision semantics or prove an alternative passes fixture tolerances; reset time after pause.
4. Gate transitions ready/flying/won/failed and guard stale timers, multi-touch, capture cancellation and repeated events. Emit explicit timestamped launch/contact/skid/win/fail events; separate visual random effects from deterministic gameplay. Spark and sizzle share event. Keep scoring/progression separate and preserve V2 intended modifiers unless authorized.
5. Replay fixtures across quality/weather tiers, test varied viewport and dt; compare outcome, position, velocity, angle and timing against TESTING.md thresholds. Show trajectory overlays or samples and report worst deviations. Stop on failed parity; ask owner before tuning launch feel or altering difficulty. No changes to older versions.
