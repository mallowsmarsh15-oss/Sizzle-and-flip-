---
name: ipad-safari-qa
description: "Reproduce, diagnose and verify Sizzle & Flip V3 on iPad Safari and desktop browsers; use for frozen Start/Rounds, touch input, audio unlock, resizing, WebGL loading, performance and storage regressions."
---

# iPad Safari QA
1. Read TESTING.md. Record commit, actual device/browser/OS, quality, orientation, network, fresh vs cached load, steps and observed symptom. Distinguish desktop WebKit/emulation from physical Safari; never claim a physical device pass from emulation.
2. For frozen menu or button, reproduce before editing: inspect console/network, hidden attribute computed display, overlay stacking/pointer-events, disabled state and handler registration. Ensure [hidden] display none and no transparent shield over controls. Check JS initialization doesn't depend on optional assets/audio success.
3. For launch, inspect pointerdown/move/up/cancel and capture/lostcapture; enforce one active pointer, correct coordinate conversion, no unintended scroll only on game surface, valid gestures under rotation. Test mouse too. For audio, verify real user gesture unlock, rejected resume handling, mute and background cleanup.
4. For WebGL, check feature support, relative asset paths/case, pinned imports, load failures, context lost fallback, resizing and capped DPR. Verify isolated V3 localStorage with graceful errors, never wipe old version data. Test visibility resume without large dt spike.
5. Run TESTING.md functional checklist; profile 60-second rainy run and 10-minute stress, frame-time p95 and median FPS, cold transfer and time-to-interactive with documented conditions. Record quality tier, renderer counts, actual values. Tune quality before physics. If access to physical iPad absent, deliver exact owner steps and pending gates.
6. Fix smallest reproducible cause; rerun original failing test and nearby controls. Capture screenshots/logs/trace before and after; check changed paths and all legacy blobs. Report pass/fail/not tested honestly and next steps.
