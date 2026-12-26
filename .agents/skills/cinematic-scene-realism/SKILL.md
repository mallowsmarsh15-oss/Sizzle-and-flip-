---
name: cinematic-scene-realism
description: "Diagnose and improve original Sizzle & Flip V3 3D kitchen materials, meshes, scale, contact and surface realism; use for tiles, stone, pan, food, plant, glass and scene screenshot reviews."
---

# Cinematic scene realism
1. Read Version-3/plan.md and ARCHITECTURE.md. Identify a single visible problem and capture the baseline at the actual gameplay camera, exposure and quality tier. Note the reference's intended material, not merely a color. Use authorized reference images for guidance, not copied assets.
2. Establish believable dimensions and silhouette first. Check pan rim thickness, handle joint, sausage shape and scale, plant pot base, countertop edge, wall/window boundaries. Verify contact using a second viewing angle in debug only; keep gameplay camera unchanged.
3. Assign distinct responses: glazed ceramic is dielectric with varied roughness and grout gaps; marble is dielectric with subtle veins at world scale and restrained clear reflections; exposed steel is metallic while cast iron/coating has a different roughness; sausage skin has restrained gloss and warm irregular coloration; leaves and soil differ. Do not assign metalness to everything shiny. Set color maps in correct color space and roughness/normal maps as data using the pinned Three.js API. Use calibrated illumination or an authorized environment texture.
4. For ambiguity, temporarily compare diagnostic renders: untextured geometry, neutral lighting, material variation, or isolated contact shadow. Change only the necessary variables and restore the final shot. Ensure imperfections correspond to use and don't become uniform procedural noise. Reduce high-frequency texture detail at mobile display scale.
5. Render before/after with identical camera and quality. Verify objects look distinct, rest on actual surfaces, are recognizable at iPad size, and don't obscure launch/landing. Check tile boundary; preserve requested palette. Assess GPU costs. Log asset rights/provenance, changed files, screenshots and any unresolved tradeoff. Refer to cinematic-lighting for light problems and procedural-weather for glass motion. No gameplay edits.
