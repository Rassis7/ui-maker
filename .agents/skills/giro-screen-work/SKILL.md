---
name: giro-screen-work
description: Use when creating a new Giro screen, changing an existing screen, or defining how Giro screens fit into the app journey and navigate to each other.
---

# Giro screen work

Use this skill to establish what screen is changing and where it belongs in Giro's journey before planning or implementation. The Giro guide and current screens define the product; UI/UX Pro Max helps evaluate new design decisions, and Superpowers provides the general planning and execution workflow.

## Resolve the screen and journey

1. Identify each screen the request needs to create or change, then classify each as a **new screen** or a **change to an existing screen**. A new screen can also require changing another screen to add its entry point. Use details the user already gave; if the affected screens or change types are unclear, ask.
2. Read `AGENTS.md`, `.agents/docs/giro_design_system.md`, `journey.html`, `flow.html`, and the relevant canonical files in `screens/`. Read `giro-demo-state.js` if it exists and is relevant to the requested interaction. Treat these project sources as authoritative for the current journey, design, links, and shared state.
3. Establish the screen's journey stage:
   - For a new screen, ask whether it belongs to a new or existing stage, and get the stage name and number.
   - For a change, identify the current screen and its stage. Ask only for details the project files and request do not establish.
4. Establish navigation into and out of the screen. For each direction, record either **none** or the connected screen and the exact user action that triggers navigation:
   - **Entry:** Which screen leads here, and what action sends the user here?
   - **Exit:** Which screen follows this one, and what action sends the user there?
5. Ask one concise, grouped clarification for missing details. Reuse answers already in the request. A vague placement such as “near vehicle registration,” an approval, deadline, or draft does not define a stage or trigger. Do not invent these details or begin implementation while they remain unresolved.

If the request includes a destination but omits its trigger, preserve the destination and ask only for the trigger. If the current journey explicitly defines a connection and the request does not change it, summarize that existing connection and confirm only when the change could affect it.

## Use Giro and UI/UX guidance together

- Follow `.agents/docs/giro_design_system.md` and existing screens for Giro's visual language, content, components, and interaction patterns. Do not redesign an existing screen unless requested.
- Use `.agents/skills/ui-ux-pro-max/SKILL.md` when the task requires a new layout, visual, interaction, responsive, or accessibility decision. Follow its query contract: use `--design-system` for a new page or system-wide visual direction; use a focused domain query for a targeted concern; add a detected-stack query when implementation guidance matters. Check that results fit the Giro product and platform. Treat results as advisory and adapt them to the Giro guide and existing patterns.
- For a change that introduces no new UI/UX decision, do not run a generic design search.

## Plan and execute with Superpowers

After the screen type, stage, entry, and exit are clear, follow `AGENTS.md` and load `$product-engineering` before planning or changing screen files. Let it choose the proportional Superpowers workflow for the task, including brainstorming when a product decision remains, writing and reviewing a formal plan when warranted, and the required implementation and verification skills. Do not duplicate or bypass those workflows here.

Before handing off to planning, summarize:

- Each affected screen and whether it is new or existing
- Stage name/number and whether it is new or existing
- Entry screen and trigger, or none
- Exit screen and trigger, or none
- Giro references reviewed and any UI/UX Pro Max guidance applied

### Example

For “Add an insurance screen near vehicle registration and then go to the dashboard,” record the dashboard as the stated destination, but ask which journey stage applies, which screen opens insurance and through what action, and what action continues to the dashboard. “Near” and “then” do not supply those missing details.
