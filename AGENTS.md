# Project guidance

## UI and UX work

- Use the project-local `ui-ux-pro-max` skill at `.agents/skills/ui-ux-pro-max/SKILL.md` as the primary UI/UX design guidance. Follow its query workflow when making new design decisions, and treat its search results as advisory.
- The existing Giro design system in `giro_design_system.md` and the current screen implementations are authoritative. Adapt any skill recommendations to that system; do not replace Giro's brand, tokens, typography, or interaction patterns.
- Do not redesign or visually alter existing screens unless the user explicitly asks. Preserve their current content, links, scripts, and behavior during maintenance work.
- `index.html`, `jornada.html`, `fluxo.html`, the screen directories, and `giro-demo-state.js` at the project root are the canonical app source. The corresponding screen directories and shared state inside `.frameground/projects/giro-ui-maker/` are symlinks to that source. A canvas edit to a screen therefore edits the canonical root file.

## Frameground

- Frameground itself is an upstream checkout kept outside this workspace. The project data lives in `.frameground/projects/giro-ui-maker/`.
- Keep all 11 frames in `frames.json`. Each frame references a root screen through a symlink; do not replace these links with duplicate HTML files.
- Keep `DESIGN.md` aligned with `giro_design_system.md`. Preserve current navigation and shared demo state when editing a frame.
