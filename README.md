# Giro UI Maker

This folder contains a local copy of the Giro screen prototypes and a Frameground canvas project for inspecting the 11 individual screens together. The original source is `~/Downloads/stitch_giro_vehicle_dashboard_system`; this workspace copy is the canonical source for this project. The source directory was left untouched.

## Screens

- `index.html` shows all 11 screens.
- `jornada.html` shows the end-to-end journey.
- `fluxo.html` lets you try the mobile flow, including the maintenance form.
- Each individual prototype is in its original `giro_*/code.html` path.
- `giro-demo-state.js` holds the shared demo state.

The Frameground manifest exposes the 11 individual pages as frames. Its screen directories and shared state are symlinks to the root files, so there is one canonical HTML source. Editing a frame in the canvas changes that root source directly. Keep the symlinks intact and do not remove or rename a screen in the canvas unless that change is intended for the app itself.

## UI design guidance

Project-level agent instructions are in `AGENTS.md`. The installed project-local UI/UX skill is `.agents/skills/ui-ux-pro-max/`. The current Giro system in `giro_design_system.md` and the existing page implementations remain authoritative; skill recommendations must be adapted to them. Existing screens must not be redesigned without explicit direction.

To reinstall the skill from this workspace, run:

```sh
npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
```

## Run Frameground

Keep the upstream application checkout outside this workspace. From this folder, clone it as a sibling (only once), install its dependencies, and start it with this project as its data root:

```sh
git clone https://github.com/basta/frameground.git ../frameground
npm ci --prefix ../frameground
PROJECTS_ROOT="$PWD/.frameground/projects" npm run dev --prefix ../frameground
```

Open <http://localhost:5173> and select `giro-ui-maker`. Frameground reads the project metadata under `.frameground/projects/giro-ui-maker/`. The canvas uses the Frameground project's own file watcher and API; no copy of the canvas application is stored here.

## Updating the canvas project

The manifest and layout are `.frameground/projects/giro-ui-maker/frames.json` and `.frameground/projects/giro-ui-maker/.opendesign/layout.json`. `DESIGN.md` in that folder is a Frameground-compatible token projection from the canonical `giro_design_system.md`; `PROJECT.md`/`FEEL.md` explain the existing prototype's visual intent. Keep token values synchronized when the canonical file changes. Do not create separate manually maintained screen copies: add a symlink to a canonical root screen when the project gains a screen.
