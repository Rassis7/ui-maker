# Project guidance

## UI and UX work

- Use the project-local UI/UX Pro Max skill at `.agents/skills/ui-ux-pro-max/SKILL.md` as advisory guidance and follow its query workflow when making new design decisions.
- `.agents/docs/giro_design_system.md` and the existing screens are authoritative. Adapt recommendations to Giro; do not replace its brand, tokens, typography, or interaction patterns.
- Do not redesign or visually alter existing screens unless explicitly asked. Preserve their content, links, scripts, and behavior during maintenance.
- Canonical app sources are `index.html`, `journey.html`, `flow.html`, `screens/*.html`, and `giro-demo-state.js`. The `screens/` and shared-state links under `.frameground/projects/giro-ui-maker/` point to these sources, so canvas edits update the canonical files.

## Frameground

- Start Frameground from the workspace root with `./start-frameground.sh`; it serves on loopback and sets `PROJECTS_ROOT` to this workspace's `.frameground/projects`.
- Keep the 11 individual frames in `.frameground/projects/giro-ui-maker/frames.json` pointing to `screens/<name>.html`, plus the `giro_jornada` frame pointing to `journey.html`; keep the source symlinks and shared demo state connected.
- Keep `frameground/` upstream source unmodified. Preserve its upstream structure and license; provenance is in `frameground/UPSTREAM.md`.
- Keep `.frameground/projects/giro-ui-maker/DESIGN.md` aligned with `.agents/docs/giro_design_system.md`. Preserve navigation and shared demo state when editing screens.
