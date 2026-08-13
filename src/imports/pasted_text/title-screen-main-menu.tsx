Proceed with the combined Title Screen identity correction
and Phase 2B Main Menu implementation.

Work in the current project state.

This implementation must follow the storyboard and timing specification
in this prompt exactly. Do not simplify the transition into a generic
fade, slide, wipe, or route animation.

==================================================
PRESERVATION REQUIREMENTS
==================================================

Preserve all previously approved work:

- Keep the complete Component Showcase intact.
- Do not delete, overwrite, simplify, or restyle ComponentShowcase.
- Preserve all design tokens, typography, spacing, borders,
  shadows, textures, motion tokens, accessibility behavior,
  and reusable component APIs from Phase 1.
- Preserve the approved Title Screen composition, layout,
  visual treatment, responsive behavior, and intro choreography.
- Preserve the temporary development review controls.
- Do not redesign unrelated files or components.
- Do not replace the current visual system with a new interpretation.
- Do not remove any existing component state demonstrations.

The existing approved visual foundation is the source of truth.

==================================================
PART 1 — CORRECT TITLE SCREEN IDENTITY
==================================================

Update only the identity content on the existing Title Screen.

Replace the current name:

FLORIAN
MOHAN

with:

HADYAN
FACHRI

Replace the current role text with:

DATA, SYSTEMS + INTERFACES

Replace the current descriptor with:

I hunt for patterns, build the systems behind them,
and design how people experience the result.

==================================================
TITLE SCREEN CONTENT REQUIREMENTS
==================================================

Preserve:

- the existing two-line name composition;
- the outlined first-name treatment;
- the solid second-name treatment;
- the hard yellow offset shadow;
- the current red impact shape;
- the black background composition;
- the existing title-screen intro choreography;
- the version label;
- the sound control;
- the currently-building metadata;
- the copyright line;
- the PRESS START control.

The final name composition must remain:

HADYAN
FACHRI

Do not merge the name into one line on desktop.

Adjust typography size, line wrapping, content width,
or local spacing only when necessary to prevent overflow.

The role text:

DATA, SYSTEMS + INTERFACES

may wrap intentionally on narrow screens,
but must remain visually dominant and clearly readable.

The descriptor must remain readable and must not collide with:

- the red impact shape;
- the name;
- PRESS START;
- the lower metadata row.

Do not change the overall Title Screen art direction.

==================================================
PART 2 — BUILD PHASE 2B: MAIN MENU
==================================================

Create a new separate screen:

src/screens/MainMenu.tsx

The Main Menu must use the existing approved foundation and components.

Do not build any destination screen yet.

Only implement:

- Main Menu layout;
- Main Menu visual states;
- Main Menu interaction;
- Title Screen to Main Menu transition;
- Main Menu to Title Screen return transition;
- development review switching.

==================================================
MAIN MENU CONTENT
==================================================

Create these six entries in this exact order:

01 — STATUS
     About Me

02 — QUESTS
     Selected Projects

03 — JOURNEY
     Experience

04 — SKILL MAP
     Tools & Capabilities

05 — ARCHIVE
     Experiments & Notes

06 — SAVE POINT
     Contact

The world label must be visually dominant.

The clear subtitle must always remain visible.

Never hide the secondary label only on hover.

Initial selection:

STATUS

==================================================
MAIN MENU ART DIRECTION
==================================================

The Main Menu should feel like:

- a fictional JRPG main menu;
- a 1990s editorial navigation screen;
- a neo-brutalist interactive title card;
- loud;
- directional;
- playful;
- personal;
- visually connected to the existing Title Screen;
- animated with controlled impact and recoil.

It must not look like:

- a SaaS dashboard;
- a standard sidebar;
- a conventional portfolio navbar;
- a generic menu card grid;
- a copied Persona interface;
- a cyberpunk HUD;
- a futuristic holographic interface;
- a generic AI-generated portfolio.

==================================================
MAIN MENU COMPOSITION
==================================================

Use:

- full-screen ink/950 background;
- subtle grain texture;
- asymmetrical vertical navigation;
- strong negative space;
- visible chapter numbers in IBM Plex Mono;
- one dominant editorial visual area;
- hard borders;
- hard offset shadows;
- a clear selected state;
- a visible current-selection indicator.

Do not center the entire menu like a conventional landing page.

The navigation should be left-aligned or deliberately offset.

Decorative elements may break the grid,
but the information hierarchy must remain obvious.

Recommended desktop structure:

LEFT:
- section indicator;
- vertical navigation;
- BackControl;
- optional small contextual metadata.

RIGHT:
- large editorial visual area;
- portrait cutout placeholder for STATUS;
- visual response area for future menu states.

Do not create boxed dashboard panels.

Do not wrap each menu item in a rounded card.

==================================================
PORTRAIT PLACEHOLDER REQUIREMENT
==================================================

Add a replaceable portrait placeholder in the Main Menu visual area.

This placeholder represents the STATUS selection.

The placeholder must be designed as:

- a large portrait cutout;
- transparent-background treatment;
- cropped from chest, shoulder, or upper body;
- black-and-white, duotone, or photocopy-style treatment;
- hard outline;
- hard offset shadow;
- subtle grain or halftone;
- partially extending beyond the content grid when appropriate;
- visually integrated with the editorial composition.

The placeholder must not look like:

- a corporate profile card;
- a circular avatar;
- a rounded profile image;
- a generic stock portrait;
- a floating glass card;
- a social-media profile photo.

Use a clear internal placeholder label:

PORTRAIT — REPLACE WITH FINAL PHOTO

This label is development-only and must be easy to remove later.

The implementation must make the portrait easy to replace
with Hadyan's actual image without changing the layout structure.

Use a dedicated asset slot or prop.

Recommended implementation:

- create a PortraitVisual component or a clearly isolated image block;
- accept a replaceable image source;
- preserve the cutout, texture, border, and shadow treatment;
- include meaningful placeholder alt text;
- do not hard-code the portrait into unrelated layout code.

When STATUS is selected:

- the portrait must be fully visible;
- the portrait may react with a small position shift or scale settle;
- the portrait must not block menu readability.

For other menu selections:

- the portrait may reduce contrast;
- shift slightly;
- partially crop;
- or be replaced by a development-only abstract preview state.

Do not invent final artwork for other sections yet.

On mobile:

- place the portrait below the selected menu information
  or crop it intentionally;
- do not let it overlap navigation labels;
- do not hide the selected item;
- preserve a clear reading order.

==================================================
MENU ITEM IMPLEMENTATION
==================================================

Reuse the existing MenuItem component.

Implement:

- default;
- hover;
- keyboard focus;
- selected;
- pressed;
- disabled only if needed.

Selected state must include:

- enlarged or strongly emphasized world label;
- visible leading marker;
- yellow/400 treatment;
- hard red offset shadow;
- accent shape entering from the left;
- optional rotation between 1 and 2 degrees;
- stronger contrast than non-selected entries;
- visible relation to the right-side visual.

Non-selected items may:

- move slightly away;
- reduce contrast;
- compress slightly;
- shift by a few pixels.

They must remain readable.

==================================================
NAVIGATION BEHAVIOR
==================================================

Support:

- mouse hover;
- click;
- Arrow Up;
- Arrow Down;
- Home;
- End;
- Enter;
- Space;
- Escape.

Arrow navigation loops:

- Arrow Down on SAVE POINT returns to STATUS;
- Arrow Up on STATUS returns to SAVE POINT.

Use semantic navigation structure.

Accessibility requirements:

- use a nav element;
- add aria-label="Main navigation";
- mark the active item with aria-current or equivalent;
- preserve visible focus rings;
- keep all items keyboard reachable;
- touch target minimum 44×44px;
- do not make hover the only way to discover information.

When Enter or click confirms an unbuilt destination:

- remain on Main Menu;
- show a small development-only inline status:

SECTION NOT YET BUILT

This status:

- must not appear as a generic toast;
- must not appear as a modal;
- must not look like final portfolio content;
- must not interrupt keyboard flow.

==================================================
TITLE SCREEN → MAIN MENU
MASTER TRANSITION CONCEPT
==================================================

Transition name:

RED PANEL COLLISION

The transition must feel:

- bumpy;
- fast;
- forceful;
- directional;
- slightly imperfect;
- controlled;
- inspired by energetic JRPG menu rhythm;
- original in composition;
- not copied from Persona.

The transition must not feel:

- smooth luxury;
- floaty;
- jelly-like;
- slow;
- generic;
- fade-based;
- like a standard route transition.

Core movement behavior:

- overshoot;
- recoil;
- settle;
- layered timing;
- maximum two corrective rebounds;
- no excessive elastic bounce.

==================================================
FULL TRANSITION STORYBOARD
==================================================

The complete transition should take approximately:

780ms to 900ms

Target default:

860ms

The following timing is the source of truth.

------------------------------------------
STAGE 0 — READY STATE
Time: before 0ms
------------------------------------------

Title Screen is fully settled.

PRESS START is visible and interactive.

The red impact shape on the right side is in its approved resting position.

No transition element is active.

------------------------------------------
STAGE 1 — BUTTON IMPACT
Time: 0ms–100ms
------------------------------------------

When PRESS START is activated:

- button scales from 1 to approximately 0.96;
- hard shadow visually compresses;
- button moves toward its shadow direction;
- optional micro impact movement of 2px–3px;
- no full-screen shake;
- input is immediately acknowledged.

The button must feel physically pressed.

Do not fade the screen.

Suggested behavior:

scale:
1 → 0.96

translate:
0 → 2px toward shadow

duration:
80ms–100ms

easing:
hard or snappy

------------------------------------------
STAGE 2 — INTERFACE RECOIL
Time: 80ms–220ms
------------------------------------------

The Title Screen reacts before the panel collision.

Animate:

- HADYAN FACHRI shifts approximately 8px–18px left;
- role and descriptor shift slightly earlier or faster;
- lower metadata compresses or moves away;
- the small red line or accent expands quickly;
- the red impact panel rotates approximately 1°–2°;
- the red panel begins accelerating inward.

The screen should feel like it is bracing for impact.

Do not move all layers at exactly the same time.

Use a small stagger:

- descriptor and metadata first;
- name second;
- panel acceleration last.

------------------------------------------
STAGE 3 — RED PANEL COLLISION
Time: 180ms–480ms
------------------------------------------

The existing red impact shape becomes the transition vehicle.

It must:

- accelerate from the right side;
- expand or translate to cover the viewport;
- slightly overshoot the left edge;
- carry a hard black outline or displaced shadow;
- create a print-misregistration impression;
- visually collide with the screen.

Suggested motion:

start:
right-side resting position

mid:
covers approximately 70% of viewport

impact:
covers 105%–110% of viewport width

recoil:
returns slightly toward 100%

The panel should briefly pass beyond its destination,
then settle into full coverage.

Use overshoot, not springy jelly motion.

Suggested sequence:

translateX:
resting → -108% → -98% → -100%

or equivalent shape expansion.

Maximum corrective positions:

2

Do not use more than two visible rebounds.

------------------------------------------
STAGE 4 — IMPACT FRAME
Time: 460ms–570ms
------------------------------------------

When the viewport is fully red,
show one short impact label.

Use:

SELECT YOUR PATH

Typography:

- IBM Plex Mono or Space Grotesk;
- uppercase;
- high contrast;
- small or medium scale;
- not a giant hero heading.

The label appears for approximately:

90ms–120ms

Suggested behavior:

- appears instantly or with a 40ms snap;
- shifts 2px;
- disappears before diagonal tear begins.

Do not create a blinking loop.

Do not add extra explanatory copy.

This impact frame must appear only during this transition.

------------------------------------------
STAGE 5 — DIAGONAL TEAR
Time: 540ms–700ms
------------------------------------------

The full-screen red panel splits into two diagonal pieces.

Create:

- upper red fragment;
- lower red fragment.

Suggested direction:

- upper fragment exits toward upper-right;
- lower fragment exits toward lower-right.

The Main Menu must already exist behind the red fragments.

The tear should reveal the Main Menu,
not load it after the fragments leave.

Use clip-path, polygon masks, or two layered transition elements.

Do not create a soft dissolve.

Suggested movement:

upper:
translateX 0 → 115%
translateY 0 → -8%
rotate 0 → 1.5°

lower:
translateX 0 → 115%
translateY 0 → 8%
rotate 0 → -1.5°

Duration:

140ms–180ms

Easing:

hard exit followed by settle.

------------------------------------------
STAGE 6 — STATUS MENU SLAM-IN
Time: 620ms–780ms
------------------------------------------

As the red fragments tear open:

- index 01 appears first;
- STATUS enters from the left;
- STATUS overshoots slightly;
- STATUS recoils once;
- About Me follows with a short stagger;
- selected marker snaps into place;
- hard red shadow lands after the label.

Suggested position behavior:

STATUS translateX:
-36px → 8px → -2px → 0

Suggested scale:

0.96 → 1.04 → 1

Duration:

180ms–240ms

Do not apply identical bounce to all menu items.

STATUS receives the strongest impact.

------------------------------------------
STAGE 7 — MENU CASCADE
Time: 690ms–840ms
------------------------------------------

The remaining menu items enter in a rapid stagger.

Suggested order:

02 QUESTS
03 JOURNEY
04 SKILL MAP
05 ARCHIVE
06 SAVE POINT

Stagger:

25ms–45ms per item

Movement:

- small horizontal entrance;
- minor vertical correction;
- no large bouncing;
- no individual full-scale animation.

The right-side portrait placeholder enters in parallel,
but with a different rhythm:

- portrait starts slightly off-position;
- overshoots by 4px–8px;
- settles once;
- shadow or outline lands a fraction later.

The portrait must not bounce repeatedly.

------------------------------------------
STAGE 8 — FINAL SETTLE
Time: 820ms–900ms
------------------------------------------

The interface settles.

At settle:

- STATUS is selected;
- STATUS is focusable;
- keyboard focus moves to STATUS;
- portrait is visible;
- other menu items are readable;
- transition layers are removed or hidden;
- body must not retain focus;
- no invisible overlay may block interaction.

No animation should continue after settle,
except approved subtle ambient texture.

PRESS START blink must stop
once transition begins.

==================================================
MOTION CHARACTER RULES
==================================================

The motion should use:

- impact;
- overshoot;
- recoil;
- settle;
- stagger;
- directional continuity.

Do not use:

- generic fade out / fade in;
- one single full-screen translate;
- default spring physics without tuning;
- excessive bounce;
- jelly elasticity;
- continuous shaking;
- random rotations;
- more than three simultaneous visual layers;
- long blocking sequences.

Overshoot guidelines:

- position overshoot: approximately 4%–10%;
- scale overshoot: approximately 1.02–1.06;
- rotation: maximum ±2° for transition objects;
- screen impact movement: maximum 2px–4px;
- corrective rebounds: maximum two.

==================================================
REDUCED MOTION VERSION
==================================================

Wire useReducedMotion into the transition.

When reduced motion is enabled:

- button may still receive an 80ms pressed state;
- skip interface recoil;
- skip panel collision;
- skip impact frame;
- skip diagonal tear;
- skip menu slam;
- show Main Menu immediately
  or use opacity no longer than 120ms;
- move focus to STATUS;
- show portrait immediately;
- do not blink;
- do not shake;
- preserve all information and interactions.

==================================================
MAIN MENU SELECTION MOTION
==================================================

When moving between menu items:

1. current selected item releases;
2. new item shifts forward;
3. accent shape enters;
4. red hard shadow lands;
5. right-side visual reacts;
6. layout settles.

Duration:

180ms–280ms

Behavior:

- selected item may overshoot by 4px–8px;
- non-selected item moves back 2px–4px;
- portrait or visual area may shift 4px–10px;
- no full-screen transition;
- no impact frame;
- no red-panel collision.

The Red Panel Collision is reserved only for:

TITLE SCREEN → MAIN MENU

Do not reuse it for simple menu selection.

==================================================
BACK TRANSITION
==================================================

Add a visible BackControl to Main Menu.

Back behavior:

- click returns to Title Screen;
- Escape returns to Title Screen;
- reverse the spatial logic of the opening transition;
- do not replay the full sequence identically backward.

Recommended return choreography:

1. menu items compress toward the left;
2. portrait shifts out slightly;
3. two red diagonal fragments return from the right;
4. fragments join into one red full-screen panel;
5. Title Screen is already behind the panel;
6. panel exits toward the right;
7. HADYAN FACHRI settles;
8. focus returns to PRESS START.

Return duration:

600ms–760ms

The return should feel quicker than entry.

With reduced motion:

- switch immediately or within 120ms opacity;
- focus returns to PRESS START.

Do not use browser history manipulation
unless already part of the project architecture.

==================================================
DEVELOPMENT REVIEW SWITCH
==================================================

Preserve and expand the temporary development review switch.

It must allow switching between:

1. TITLE SCREEN
2. MAIN MENU
3. COMPONENTS

The review switch is development-only.

Requirements:

- visually separate it from the portfolio UI;
- do not let it become final navigation;
- do not remove Component Showcase;
- preserve screen state where practical;
- do not make the review switch part of the motion storyboard;
- direct review switching may be instant.

==================================================
RESPONSIVE TRANSITION BEHAVIOR
==================================================

Verify at:

- Desktop: 1440px
- Tablet: 834px
- Mobile: 390px

Desktop:

- use full Red Panel Collision choreography;
- portrait may occupy the right side prominently;
- preserve large expressive type.

Tablet:

- reduce panel travel distance when needed;
- reduce portrait scale before reducing information;
- preserve diagonal tear;
- reduce overshoot by approximately 15%–25%.

Mobile:

- reduce movement distance by approximately 40%;
- reduce scale overshoot;
- keep total duration approximately 650ms–760ms;
- portrait appears below selected information or in a safe cropped area;
- prevent navigation overlap;
- diagonal tear may use a steeper angle;
- no forced desktop composition;
- allow vertical scrolling when viewport height requires it.

==================================================
STRICT BANS
==================================================

Do not introduce:

- gradients;
- glassmorphism;
- backdrop blur;
- glowing orbs;
- bento layouts;
- rounded SaaS cards;
- floating 3D objects;
- generic dashboards;
- generic portfolio navigation;
- motivational filler copy;
- fake statistics;
- Persona logos;
- Persona fonts;
- Persona characters;
- copied Persona menu compositions;
- project cards;
- skill nodes;
- contact forms;
- destination pages;
- invented portfolio content.

Do not use Anime.js, GSAP, or another new animation library
unless the current project already includes it.

Use the existing motion system and current project stack.

Do not introduce a new library only for this transition.

==================================================
VERIFICATION
==================================================

Before finishing, verify:

1. Title Screen displays:
   - HADYAN
   - FACHRI
   - DATA, SYSTEMS + INTERFACES
   - the final approved descriptor

2. No text overflow at:
   - 1440px
   - 834px
   - 390px

3. PRESS START activates the exact Red Panel Collision sequence.

4. The transition includes:
   - button impact;
   - interface recoil;
   - red panel collision;
   - SELECT YOUR PATH impact frame;
   - diagonal tear;
   - STATUS slam-in;
   - menu cascade;
   - final settle.

5. Main Menu opens with STATUS selected.

6. Focus moves to STATUS after transition.

7. BackControl and Escape return to Title Screen.

8. Focus returns to PRESS START.

9. Keyboard navigation works through all six entries.

10. Portrait placeholder:
    - exists;
    - is replaceable;
    - is not a rounded avatar;
    - does not block navigation;
    - works on desktop, tablet, and mobile.

11. Reduced-motion mode skips disruptive choreography.

12. Component Showcase remains fully intact.

13. Development review switch exposes:
    - TITLE SCREEN
    - MAIN MENU
    - COMPONENTS

14. TypeScript build is clean.

15. Runtime and browser console are clean.

16. No transition overlay remains after settle.

17. No approved token or reusable component was unnecessarily changed.

==================================================
FINAL REPORT
==================================================

At the end, report:

1. Files created
2. Files modified
3. Title Screen content corrections
4. Main Menu structure
5. Components reused
6. Portrait placeholder implementation
7. Exact transition stages implemented
8. Actual transition duration
9. Main Menu selection behavior
10. Back transition behavior
11. Keyboard and focus behavior
12. Responsive behavior
13. Reduced-motion behavior
14. Any deviation from this storyboard
15. Any storyboard requirement that could not be implemented

Stop after completing and verifying:

- Title Screen identity correction;
- Main Menu;
- Red Panel Collision transition;
- portrait placeholder;
- return transition.

Do not build STATUS, QUESTS, JOURNEY,
SKILL MAP, ARCHIVE, or SAVE POINT destination screens yet.