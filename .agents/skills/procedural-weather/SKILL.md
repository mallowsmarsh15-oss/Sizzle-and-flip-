---
name: procedural-weather
description: "Create or refine mobile-friendly rain beyond windows, droplets on glass, wind, condensation, steam and weather presets for the cinematic kitchen; use for ambient effects and weather performance."
---

# Procedural weather
- Treat weather as presentation-only. Use distinct layers: exterior rain behind pane, drops on glass, interior steam above cookware. Clip exterior weather to window bounds and glass droplets to pane; prevent particles crossing interior walls. Maintain recognizable background silhouettes.
- Prefer seeded bounded particles or animated texture/mask for distant streaks. Give exterior streaks wind drift and depth; give drops irregular gravity-driven paths, merge sparse nearby drops, age/fade and replenish within a fixed pool. Show highlight/distortion modestly; avoid expensive true refraction unless measured. Steam rises, expands, fades and stays away from controls. Tie sparks to simulation collision events, not weather.
- Scale with elapsed seconds, not frame count. Clamp visual delta and pause on background; don't catch up a backlog. Use deterministic seeds for screenshot comparability and no per-frame allocations. Quality tiers lower density/update rate or use simple texture animation; never change simulation.
- Implement rainy evening first; add presets only after approval and pilot gate. Separate parameters for rain intensity, wind, outdoor color, glass density and ambience. If lightning added later, avoid rapid/full-screen flashing and offer reduced-motion/no-flash option.
- Observe at least 60 seconds at gameplay camera: downward glass runs, no outside particles leaking indoors, bounded counts, seamless transitions/pause; screenshot both layers and profile FPS with effects on/off. Use TESTING.md and report actual device evidence.
