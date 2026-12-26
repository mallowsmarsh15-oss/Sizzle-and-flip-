# Sizzle & Flip — Version 3 agent instructions

Scope: Version-3/ only. Read the existing root AGENTS.md; this file specifically permits Three.js/WebGL and modular JavaScript for V3 in place of the original Canvas 2D renderer. Preserve all other compatibility and quality rules.

## Non-negotiable rules
- Do not edit, delete, rename, or migrate files in Version 1 (root index.html) or Version-2/. Keep the user's existing Version-3/Sizzle and flip file intact. Do not change repository settings, Pages deployment, or root AGENTS.md without approval.
- Build an original cooking game; do not reproduce another game's distinctive assets, levels, text, or interface. Read plan.md, ARCHITECTURE.md and TESTING.md before implementation.
- Preserve the established flip interaction and physics. Treat Version-2/index.html as a read-only reference, not a replacement target. Record baseline traces before extraction. Ask before changing feel, scoring, difficulty, gestures, or existing feature scope.
- Use 3D visuals around a deterministic 2D gameplay plane. Do not let camera, rain, audio, visual quality or frame rate change game outcomes.
- Keep V3 saves isolated from V1/V2 (versioned sizzleFlipV3 keys); do not automatically import or overwrite older saves.
- Use original, user-authorized, or explicitly commercially redistributable assets. Record provenance and applicable license/attribution before adding files; retain third-party notices and do not copy unlicensed Ground Scene Realism material. Never assume the V2 models are licensed for reuse solely because they are in GitHub.
- Use free/static web-compatible tools initially. Ask before costs, major dependency changes, external services, license changes, or major creative decisions.

## Work cycle
1. Read existing code and diff; identify relevant skill(s) in ../.agents/skills/.
2. State intended change, acceptance tests, risk and rollback. Prefer one small vertical slice at a time.
3. Implement within Version-3/; pin and document dependencies; keep visual and physics modules independent.
4. Run tests and inspect actual rendered results when available; report commands, evidence and failures. Never claim physical iPad testing from emulation.
5. Compare before/after and update plan.md progress only when evidence supports it. Review changed paths and commit only authorized files. Stop for unexpected changes or failed gates.

## Skill selection
- cinematic-scene-realism: material, prop and scene quality
- threejs-development: WebGL setup, asset loading, render lifecycle
- cinematic-lighting: composition, exposure, light and shadow
- procedural-weather: exterior rain, droplets, wind, steam, weather presets
- game-physics: baseline extraction, trajectories, collision and regression
- immersive-audio: rain, impact, sizzle and audio lifecycle
- ipad-safari-qa: touch, rendering, audio, storage, device performance

Use only skills related to the current task. Treat TESTING.md as release gates. When a gate cannot be tested, mark it unverified and give the owner a precise reproduction checklist.
