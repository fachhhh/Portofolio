Proceed with Phase 3C v2: Role Selector Band Polish.

Work in the current project state.

This is a narrow refinement pass.
Focus only on the role-selector area inside the existing STATUS screen.

Do not begin Phase 3D.
Do not redesign the full STATUS layout.
Do not change the existing RoleDetailDialog behavior.

==================================================
SOURCE OF TRUTH AND PRESERVATION
==================================================

Preserve all approved and currently working features:

- Title Screen
- Main Menu
- Red Panel Collision
- STATUS destination screen
- current STATUS content
- current portrait system
- RoleDetailDialog
- role dialog content
- Possible Focus chips
- Related Topics links
- Component Showcase
- development review controls
- accessibility behavior
- reduced-motion behavior
- existing motion personalities for:
  - DATA EXPLORER
  - INTERFACE DESIGNER
  - SOFTWARE BUILDER

Clicking each role must continue to open the correct dialog.

Do not regress any working interaction.

==================================================
GOAL
==================================================

Refine only the role-selector layout inside STATUS.

Current issue:
- the three role triggers stack vertically on the left;
- they leave too much empty horizontal space;
- they do not feel large enough relative to the composition;
- they do not yet act like a major interaction band.

New goal:
- make the role selector feel like a strong horizontal editorial band;
- use more horizontal space;
- make the role triggers larger;
- preserve the current art direction and overall concept;
- keep them visually related to the current version, not a redesign.

This is a re-layout and scale polish,
not a conceptual replacement.

==================================================
KEEP THE CURRENT CONCEPT
==================================================

Do not change the concept into:

- a standard navbar
- ordinary tabs
- equal pill buttons
- a generic segmented control
- a row of identical cards
- a dashboard control strip

Keep the current concept:

- three expressive role triggers;
- each role has a unique silhouette or treatment;
- each role has its own motion personality;
- the triggers feel editorial, bold, and slightly irregular;
- the whole module feels like a role band or role files strip.

==================================================
ROLE LABELS
==================================================

Preserve these exact role labels:

- DATA EXPLORER
- INTERFACE DESIGNER
- SOFTWARE BUILDER

Preserve their click, hover, focus, pressed, selected,
and dialog-opening behavior.

Do not change the dialog content.

==================================================
LAYOUT CHANGE REQUIRED
==================================================

Change the role-selector layout from a vertical stack
to a horizontal or mostly horizontal arrangement.

Preferred desktop direction:

- one horizontal band;
- or a staggered horizontal arrangement;
- not a simple straight line if that feels too rigid;
- the three items should use the width more effectively.

Allowed desktop arrangements:

Option A — full horizontal band:
[ DATA EXPLORER ] [ INTERFACE DESIGNER ] [ SOFTWARE BUILDER ]

Option B — staggered horizontal band:
[ DATA EXPLORER ]   [ INTERFACE DESIGNER ]
        [ SOFTWARE BUILDER ]

Option C — one-line band with slight vertical offsets:
- DATA EXPLORER slightly higher
- INTERFACE DESIGNER most central
- SOFTWARE BUILDER slightly lower

Choose the version that best fits the current STATUS layout
without harming readability or causing overlap.

The final result must clearly feel more horizontal than vertical.

==================================================
SCALE CHANGE REQUIRED
==================================================

Make the role triggers larger.

Increase:

- overall trigger height
- visual weight
- padding
- usable click area
- perceived importance in the page hierarchy

The role triggers should no longer feel like medium buttons.

They should feel like:
- identity modules
- major interaction pieces
- a featured selector band

Do not make them absurdly oversized.
Increase them enough to clearly improve presence.

==================================================
SIZE RELATIONSHIPS
==================================================

Do not make all three exactly identical in width.

Suggested relationships:

- DATA EXPLORER = medium-large
- INTERFACE DESIGNER = largest / longest
- SOFTWARE BUILDER = medium-large

Allow slight differences in:

- width
- vertical position
- rotation
- shadow mass
- silhouette emphasis

Keep them visibly part of one family.

==================================================
VISUAL PRESERVATION
==================================================

Preserve the current art direction:

- hard borders
- hard offset shadows
- dark surfaces
- paper/yellow/red accent logic
- slight irregularity
- slight rotation where appropriate
- strong editorial feel

Do not flatten their individuality.

DATA EXPLORER should still feel like DATA EXPLORER.
INTERFACE DESIGNER should still feel like INTERFACE DESIGNER.
SOFTWARE BUILDER should still feel like SOFTWARE BUILDER.

Do not rewrite their personalities.

==================================================
MOTION PRESERVATION
==================================================

Preserve each role's existing motion personality and dialog-open behavior.

Do not redesign animation behavior in this phase.

Only adjust motion if necessary to match the new size or layout,
but do not perform Phase 3D motion polish yet.

Keep:

- hover behavior
- focus behavior
- click behavior
- selected behavior
- dialog open behavior
- focus return after dialog close

==================================================
SECTION LABEL
==================================================

Preserve the existing role-section heading,
such as:

- ROLE FILES
or equivalent current label

You may reposition it slightly if needed
to support the new horizontal band.

Do not turn it into a large new section redesign.

==================================================
SPACING AND COMPOSITION
==================================================

The role band should:

- occupy more width
- reduce the sense of empty dead space
- sit more confidently in the composition
- feel integrated with the STATUS page rhythm

Do not push it so far right that it collides with the portrait area.
Do not allow it to overlap the portrait or education in a broken way.

You may:

- shift the role area slightly toward center;
- widen its container;
- reduce unused surrounding space;
- align it more intentionally with nearby content.

==================================================
RESPONSIVE BEHAVIOR
==================================================

Desktop:
- prefer a horizontal or staggered-horizontal role band

Tablet:
- may become a two-row staggered layout if needed
- preserve strong sizing and individuality

Mobile:
- may return to a vertical stack if necessary
- preserve larger size and better spacing than before
- do not force a cramped horizontal layout on small screens

At all sizes:
- preserve clear tap targets
- preserve visible focus states
- preserve dialog opening behavior

==================================================
ACCESSIBILITY
==================================================

Preserve and verify:

- triggers remain real interactive elements
- keyboard navigation still works
- Enter and Space still open the dialog
- visible focus states remain obvious
- touch target minimum 44×44px
- no information only on hover
- focus returns correctly after dialog close

==================================================
STRICT SCOPE
==================================================

Do not:

- start Phase 3D
- redesign the full STATUS page
- move unrelated sections substantially
- rewrite content
- modify dialog copy
- change Main Menu logic
- change Title Screen
- change Red Panel Collision
- build any new destination page
- replace the role dialog
- create a navbar
- create generic tabs
- make all buttons identical
- report completion from code changes alone

==================================================
VISIBLE IMPLEMENTATION REQUIREMENT
==================================================

The updated role band must be visibly rendered
in the active STATUS screen.

Do not only create unused styles or components.

Before reporting completion, confirm in preview that:

1. the role-selector area is now visibly more horizontal;
2. the role triggers are visibly larger;
3. the layout still feels like the same concept;
4. all three roles still open their dialogs;
5. no old vertical-only layout remains active.

==================================================
VERIFICATION
==================================================

Before finishing, verify:

1. DATA EXPLORER is still interactive.
2. INTERFACE DESIGNER is still interactive.
3. SOFTWARE BUILDER is still interactive.
4. All three dialogs still open correctly.
5. Keyboard focus still works.
6. Focus still returns correctly after closing a dialog.
7. The role band is visibly more horizontal than before.
8. The role triggers are visibly larger than before.
9. The module still fits the STATUS composition.
10. No collision occurs with portrait or nearby content.
11. 1440px works.
12. 834px works.
13. 390px works.
14. TypeScript build is clean.
15. Runtime and browser console are clean.

==================================================
FINAL REPORT
==================================================

At the end, report:

1. files modified
2. final role-band layout choice
3. size changes made
4. whether the concept was preserved
5. responsive behavior
6. interactions verified
7. any deviation from this specification

Stop after completing Phase 3C v2.

Do not begin Phase 3D.