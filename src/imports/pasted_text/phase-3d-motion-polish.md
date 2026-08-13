Proceed with Phase 3D: Motion, Transition, and Main Menu Preview Polish.

Work in the current project state.

Phase 3C must already be complete.

This phase focuses on:

1. RoleDetailDialog open and close choreography
2. RoleDetailDialog pattern and heading readability
3. Main Menu → destination transition system
4. STATUS → Main Menu return orchestration
5. transition screen-swap timing
6. Main Menu right-side detail preview behavior

Do not redesign the Phase 3C STATUS layout.

==================================================
SOURCE OF TRUTH AND PRESERVATION
==================================================

Preserve:

- Title Screen
- Main Menu
- Red Panel Collision
- STATUS layout from Phase 3C
- RoleSelector
- RoleDetailDialog content
- Component Showcase
- development review controls
- all design tokens
- all accessibility behavior
- all contact links
- all personal content
- all responsive behavior

Do not remove or rewrite working content.

==================================================
PART 1 — ROLE DIALOG MOTION POLISH
==================================================

Current issue:

The RoleDetailDialog enters with impact,
but its exit appears to fade away gradually.

The exit must have equivalent physical energy.

The open and close animations must speak the same motion language:

- impact;
- compression;
- overshoot;
- recoil;
- directional launch;
- settle.

Do not make the close animation a simple fade.

==================================================
ROLE DIALOG OPEN MOTION
==================================================

Preserve the overall current opening concept,
but refine it if necessary.

Recommended open behavior:

1. Trigger compresses.
2. Backdrop activates quickly.
3. Panel enters directionally.
4. Panel overshoots once.
5. Panel recoils once.
6. Shadow lands slightly after the panel.
7. Title locks into place.
8. Story content settles.
9. Chips enter in a light cascade.

Target open duration:

420ms–560ms

Suggested transform rhythm:

scale:
0.94 → 1.05 → 0.99 → 1

position:
off-screen or angled start
→ 4%–8% overshoot
→ small recoil
→ final position

Do not use excessive spring elasticity.

==================================================
ROLE DIALOG CLOSE MOTION
==================================================

Create a close sequence with equal visual weight.

Recommended close behavior:

1. Chips and supporting content reduce emphasis,
   but do not all fade simultaneously.
2. Panel compresses slightly.
3. Panel recoils briefly in the opposite direction.
4. Panel launches toward its exit direction.
5. Hard shadow separates or trails slightly.
6. Backdrop exits after the panel is committed.
7. Focus returns to the triggering role.

Suggested transform rhythm:

scale:
1 → 0.97 → 1.02 → 0.92

position:
0 → small opposite recoil
→ launch beyond viewport

Target close duration:

300ms–430ms

The close animation does not have to be a literal reversed playback,
but it must feel physically related to the opening animation.

Do not:

- use a fade-only close;
- hide the panel before its exit motion finishes;
- remove dialog state before close animation completes;
- change focus before the panel has visually left;
- let backdrop disappear before the panel begins exiting.

==================================================
ROLE DIALOG PATTERN POLISH
==================================================

Current star pattern is too bright and visually dominant.

Reduce the pattern intensity.

Target:

- opacity approximately half of the current appearance;
- recommended final opacity: 14%–20%;
- pattern color closer to ink/800 or ink/900;
- reduce contrast against background;
- increase tile size from approximately 48px
  toward 56px–72px where appropriate;
- retain visibility as a subtle texture;
- keep paragraphs on a darker reading surface.

The pattern should be noticed second,
not first.

Do not remove it entirely.

==================================================
ROLE DIALOG SECTION HEADING POLISH
==================================================

Current headings:

- POSSIBLE FOCUS
- RELATED TOPICS

are too thin and visually merge into the background.

Improve them using:

- Space Grotesk or existing UI font;
- weight 700;
- size approximately 13px–14px;
- improved contrast;
- reduced excessive tracking;
- optional short line, marker, or dossier plate.

Suggested hierarchy:

POSSIBLE FOCUS
- yellow/400 or paper/100

RELATED TOPICS
- paper/100, blue/300, or another approved accent

Do not introduce unapproved colors.

These must read as section headings,
not faint metadata.

==================================================
PART 2 — DESTINATION TRANSITION FAMILY
==================================================

Create a dedicated destination transition system
for Main Menu → destination screens.

This transition family must be different from:

TITLE SCREEN → MAIN MENU
Red Panel Collision

The Red Panel Collision remains exclusive to
Title Screen → Main Menu.

Transition family name:

FOUR-WAY SHARD COLLAPSE

This transition will initially be implemented for:

MAIN MENU → STATUS
STATUS → MAIN MENU

The architecture should remain reusable for future destination screens.

==================================================
FOUR-WAY SHARD COLLAPSE CONCEPT
==================================================

Four triangular or polygonal shards enter from:

- top;
- right;
- bottom;
- left.

They converge toward the center.

When the viewport is fully covered:

- swap the underlying screen;
- the destination screen must already be mounted or ready;
- then reopen the shards outward;
- reveal the selected destination;
- finish with a small recoil and settle.

For STATUS:

Use an orange transition palette.

Recommended color:

- approved warm orange derived from existing red/yellow palette;
- for example a controlled orange around #F05A28,
  only if a new semantic transition token is necessary;
- hard black outline;
- optional yellow secondary edge;
- no gradient.

Do not use plain black as the primary transition fill.

==================================================
MAIN MENU → STATUS STORYBOARD
==================================================

Target duration:

700ms–900ms

Stage 1 — Confirm
0ms–100ms

- selected STATUS item receives pressed feedback;
- selected line or frame reacts;
- panel preview acknowledges confirmation.

Stage 2 — Shard entry
80ms–360ms

- top shard enters downward;
- right shard enters leftward;
- bottom shard enters upward;
- left shard enters rightward;
- timings are slightly staggered;
- shards overshoot toward the center;
- one controlled recoil.

Stage 3 — Full cover
340ms–460ms

- viewport becomes fully orange;
- no old or new screen is visible;
- optional short label:
  OPENING STATUS
  or
  STATUS LOADED
- label appears briefly and remains understated.

Stage 4 — Screen swap
while fully covered

- change underlying screen from Main Menu to STATUS;
- mount and prepare STATUS;
- do not reveal STATUS before screen swap is complete;
- focus must not move prematurely.

Stage 5 — Shard opening
440ms–720ms

- four shards return toward their originating sides
  or open in a complementary direction;
- STATUS is already visible behind them;
- shards reveal the page from center outward.

Stage 6 — Destination settle
650ms–850ms

- STATUS identity composition performs a small entrance response;
- no full replay of StatusScreen content;
- portrait and heading may overshoot subtly;
- focus moves to STATUS BackControl or primary heading,
  whichever is semantically appropriate;
- transition overlay is removed.

Maximum:

- two corrective rebounds;
- three simultaneous conceptual layers;
- rotation ±2°;
- screen shake 2px–4px at most.

==================================================
STATUS → MAIN MENU STORYBOARD
==================================================

Current bug:

The Main Menu sometimes appears before the transition begins.

This must be fixed through proper transition orchestration.

Correct order:

1. STATUS remains visible.
2. Four shards enter and fully cover STATUS.
3. Only after full coverage:
   change underlying screen to Main Menu.
4. Main Menu must be ready behind the shards.
5. Shards open.
6. STATUS remains selected.
7. Focus returns to STATUS menu item.

Never:

- swap screen before full coverage;
- show Main Menu first and animate afterward;
- remove STATUS before the overlay covers it;
- reveal a blank frame.

Return transition may be slightly faster:

Target:

600ms–780ms

Use the same orange shard family,
but a complementary stagger or rotation.

It should feel related,
not like an identical replay.

==================================================
TRANSITION STATE MACHINE REQUIREMENTS
==================================================

Implement a reliable transition state machine.

Suggested conceptual states:

- idle
- entering-cover
- covered
- swapping-screen
- revealing-destination
- settling
- complete

Do not base critical screen swapping solely on fragile arbitrary delays
without explicit phase control.

Requirements:

- current screen remains mounted until full cover;
- target screen is mounted during full cover;
- screen swap occurs only in covered state;
- transition overlay has highest appropriate z-index;
- no pointer interaction during transition;
- no invisible overlay remains afterward;
- repeated rapid input cannot launch duplicate transitions;
- Back and Escape are blocked or safely queued during active transition.

==================================================
REUSABLE DESTINATION TRANSITION ARCHITECTURE
==================================================

The system should be reusable later for:

- QUESTS
- JOURNEY
- SKILL MAP
- ARCHIVE
- SAVE POINT

Do not build those pages now.

Create a reusable transition component or configuration where practical.

Possible component name:

DestinationTransition
FourWayShardTransition

Possible configuration:

- color
- label
- direction pattern
- duration
- onCovered
- onComplete
- reduced motion

Do not overengineer.

STATUS is the only destination integrated in this phase.

==================================================
PART 3 — MAIN MENU RIGHT-SIDE PREVIEW FLOW
==================================================

Current issue:

If clicking a Main Menu item immediately opens a destination page,
the right-side preview panel does not provide enough information
or purpose.

Refine the interaction model.

==================================================
SELECTION STATE
==================================================

When the user:

- hovers;
- focuses;
- uses Arrow Up/Down;
- changes menu selection;

the right-side panel shows a visual preview only.

Examples:

STATUS:
- portrait preview

QUESTS:
- project collage placeholder

JOURNEY:
- timeline strips placeholder

SKILL MAP:
- node diagram placeholder

ARCHIVE:
- paper/poster collage placeholder

SAVE POINT:
- contact-symbol composition

Do not build final destination content.

==================================================
DETAIL PREVIEW STATE
==================================================

When a menu item is clicked once with a mouse:

- do not immediately open the destination;
- expand or reveal contextual detail in the right panel;
- show a short description;
- show a clear action label.

Examples:

STATUS:

Description:
Who I am, what I’m exploring,
and how I work across data,
systems, and interfaces.

Action:
OPEN STATUS

QUESTS:

Description:
Selected projects, experiments,
and the decisions behind them.

Action:
OPEN QUESTS

JOURNEY:

Description:
The experiences, teams,
and milestones that shaped my work.

Action:
OPEN JOURNEY

SKILL MAP:

Description:
Tools, capabilities,
and the paths I’m still exploring.

Action:
OPEN SKILL MAP

ARCHIVE:

Description:
Visual studies, unfinished ideas,
notes, and creative experiments.

Action:
OPEN ARCHIVE

SAVE POINT:

Description:
Contact details, professional links,
and ways to reach me.

Action:
OPEN SAVE POINT

The detail preview should appear only after click or explicit activation.

It should not appear during ordinary hover or selection.

==================================================
KEYBOARD BEHAVIOR
==================================================

Preserve an efficient keyboard path.

Recommended:

- Arrow keys change selection and visual preview.
- First Enter reveals detail preview.
- Second Enter activates OPEN action.
- Escape closes detail preview and returns to selection state.
- When no detail preview is open, Escape returns to Title Screen.

Alternative allowed:

- Enter directly opens the destination,
  while an explicit secondary keyboard command opens preview.

However, mouse and keyboard behavior must remain understandable
and accessible.

Prefer the two-step confirmation model for consistency:

selection
→ detail preview
→ open destination

Do not require double-click.

==================================================
DETAIL PREVIEW VISUAL DESIGN
==================================================

The right-side preview must remain editorial,
not become a generic card.

Use:

- hard outline;
- hard shadow;
- short description;
- action label;
- selected menu title;
- optional metadata;
- current preview visual.

The detail layer may slide, stamp, unfold, or reveal.

Do not:

- use a modal;
- use a toast;
- use a rounded card;
- hide the menu;
- navigate automatically on hover;
- invent final portfolio data.

==================================================
STATUS INTEGRATION
==================================================

For STATUS:

1. Highlight STATUS.
2. Right panel shows portrait preview.
3. Click STATUS:
   reveal STATUS detail copy and OPEN STATUS action.
4. Click OPEN STATUS or confirm again:
   run Four-Way Shard Collapse.
5. Reveal STATUS page.
6. Back:
   run reverse shard transition.
7. Return to Main Menu with:
   - STATUS selected;
   - detail preview may remain open or return to visual preview,
     choose one consistent behavior;
   - keyboard focus returns correctly.

Recommended after back:

- STATUS remains selected;
- panel returns to visual preview state;
- focus returns to STATUS menu trigger.

==================================================
ROLE DIALOG AND DESTINATION TRANSITION SEPARATION
==================================================

Do not confuse these two motion systems:

RoleDetailDialog:
- local overlay within STATUS;
- dossier slam and launch.

DestinationTransition:
- full-screen navigation between Main Menu and STATUS;
- four-way orange shard convergence.

Red Panel Collision:
- Title Screen to Main Menu only.

Each must remain visually distinct.

==================================================
REDUCED MOTION
==================================================

RoleDetailDialog:

- no heartbeat;
- no dramatic slam;
- open/close instant or within 120ms;
- preserve focus behavior.

Destination transition:

- skip shard movement;
- switch screens instantly or within 120ms opacity;
- swap focus correctly;
- do not show impact labels;
- no screen shake.

Main Menu detail preview:

- reveal instantly or within 120ms;
- preserve state and focus.

==================================================
RESPONSIVE
==================================================

Verify:

- 1440px
- 834px
- 390px

Role dialog:

- desktop: dossier overlay;
- tablet: reduced decoration;
- mobile: near-full-screen, scrollable;
- close control always visible.

Shard transition:

- desktop: full four-way choreography;
- tablet: reduce overshoot 15%–25%;
- mobile: reduce travel distance and duration;
- shards must fully cover viewport;
- no gaps at viewport edges.

Main Menu preview:

- desktop: right-side visual + detail;
- tablet: maintain readable two-region layout;
- mobile: detail preview may expand below selected menu item
  or appear in a dedicated inline region;
- action remains visible;
- no accidental destination open on scroll or touch.

==================================================
ACCESSIBILITY
==================================================

Preserve and verify:

- keyboard behavior;
- focus management;
- aria-current;
- dialog semantics;
- focus trap;
- focus return;
- screen-reader labels;
- touch target minimum 44×44px;
- reduced-motion support;
- no hover-only information;
- transition overlays marked decorative where appropriate;
- focus does not land on hidden screens;
- inactive screens are not exposed incorrectly to assistive technology.

==================================================
STRICT SCOPE
==================================================

Do not:

- redesign the Phase 3C STATUS layout;
- rewrite role content;
- rewrite personal content;
- build other destination pages;
- remove Component Showcase;
- modify Title Screen composition;
- replace Red Panel Collision;
- add Anime.js, GSAP, or another new animation library;
- add gradients;
- add glassmorphism;
- add generic modals;
- introduce direct Persona assets;
- report completion from TypeScript build alone.

==================================================
VISIBLE IMPLEMENTATION REQUIREMENT
==================================================

All implemented behavior must be visibly connected
to the active application.

Before reporting completion:

1. verify RoleDetailDialog visibly uses the new close motion;
2. verify star pattern is visibly darker;
3. verify section headings are visibly clearer;
4. verify Main Menu → STATUS visibly uses orange four-way shards;
5. verify STATUS → Main Menu does not reveal menu early;
6. verify Main Menu detail preview appears only after activation;
7. verify OPEN STATUS activates the destination;
8. verify no old transition branch remains active.

Do not leave new components unused.

==================================================
VERIFICATION
==================================================

Before finishing, manually verify:

ROLE DIALOG:
1. all three roles open;
2. open motion is bumpy and controlled;
3. close motion launches out rather than fading;
4. backdrop timing is correct;
5. focus returns;
6. pattern is less dominant;
7. POSSIBLE FOCUS is readable;
8. RELATED TOPICS is readable.

DESTINATION TRANSITION:
9. Main Menu → STATUS uses orange four-way shards;
10. STATUS does not appear before full cover;
11. STATUS → Main Menu uses correct screen-swap order;
12. Main Menu does not appear early;
13. STATUS remains selected after return;
14. focus returns correctly;
15. repeated rapid input does not break state;
16. no overlay remains after transition.

MAIN MENU PREVIEW:
17. selection only changes visual preview;
18. click reveals detail preview;
19. OPEN STATUS runs the transition;
20. Escape dismisses detail preview;
21. keyboard flow works;
22. mobile flow is usable.

GLOBAL:
23. reduced motion works;
24. 1440px works;
25. 834px works;
26. 390px works;
27. TypeScript build is clean;
28. runtime and console are clean;
29. all previous screens remain intact.

==================================================
FINAL REPORT
==================================================

Report:

1. files created;
2. files modified;
3. RoleDetailDialog open/close changes;
4. pattern adjustment;
5. section heading adjustment;
6. destination transition component;
7. exact screen-swap orchestration;
8. Main Menu preview interaction;
9. keyboard flow;
10. focus behavior;
11. responsive behavior;
12. reduced-motion behavior;
13. visible interactions manually verified;
14. deviations from this specification.

Stop after completing Phase 3D.

Do not begin building another destination page.