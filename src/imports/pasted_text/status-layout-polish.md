Proceed with Phase 3C: STATUS Layout and Visual Rhythm Polish.

Work in the current project state.

This phase focuses only on the existing STATUS destination screen.

Do not implement Phase 3D motion and navigation changes yet.

==================================================
SOURCE OF TRUTH AND PRESERVATION
==================================================

Preserve all approved and working features:

- Title Screen
- Main Menu
- Red Panel Collision transition
- existing Main Menu navigation behavior
- STATUS destination screen
- RoleSelector
- RoleDetailDialog
- all three role descriptions
- Possible Focus chips
- Related Topics links
- Component Showcase
- development review controls
- existing design tokens
- existing typography
- existing accessibility behavior
- existing reduced-motion behavior
- existing external links and contact data

Do not remove, replace, or regress any working Phase 3B interaction.

The three roles must remain:

- DATA EXPLORER
- INTERFACE DESIGNER
- SOFTWARE BUILDER

Clicking them must continue opening the correct RoleDetailDialog.

==================================================
CURRENT PROBLEMS TO FIX
==================================================

The existing STATUS screen has several layout problems:

1. The left side becomes too empty below the role selector.
2. The portrait and education panel visually overlap or compete.
3. The role triggers are too small relative to the available space.
4. The overall STATUS screen feels quieter and more monotonous
   than the Title Screen and Main Menu.
5. The page lacks clear visual rhythm and changes in scale.
6. Information is distributed unevenly:
   - left side too empty;
   - right side too crowded.
7. Important content such as Current Status, Interests,
   Availability, and Contact is not contributing strongly enough
   to the visual composition.

Fix these problems without turning the page into a dashboard
or a grid of identical cards.

==================================================
DESIGN GOAL
==================================================

Transform STATUS into a lively personal character dossier.

It should feel like:

- an editorial character profile;
- a personal manifesto;
- a current-life snapshot;
- a fictional JRPG status screen;
- a 1990s magazine or dossier composition;
- visually energetic but still readable;
- connected to the Title Screen and Main Menu.

It must not feel like:

- a conventional About Me page;
- a CV;
- a profile dashboard;
- a SaaS account page;
- a collection of generic cards;
- a static article;
- fake RPG statistics;
- a quiet corporate bio.

The page must have stronger:

- scale contrast;
- overlap;
- rhythm;
- hierarchy;
- visual tension;
- intentional density.

==================================================
TARGET PAGE STRUCTURE
==================================================

Reorganize STATUS into three principal zones:

1. IDENTITY HERO
2. ROLE SELECTOR
3. CURRENT SNAPSHOT

These zones may overlap visually,
but the reading order must remain understandable.

==================================================
ZONE 1 — IDENTITY HERO
==================================================

The Identity Hero should contain:

- STATUS section label
- HADYAN FACHRI
- DATA, SYSTEMS + INTERFACES
- education
- short bio
- portrait
- optional small metadata

Use this content exactly:

NAME:
Hadyan Fachri

PRIMARY IDENTITY:
DATA, SYSTEMS + INTERFACES

EDUCATION:
Computer Science
Universitas Indonesia

SHORT BIO:

I like finding patterns in data, building the systems behind them,
and questioning whether the interface actually makes sense for
the people using it.

Right now, I’m exploring fintech, machine learning, computer vision,
and the messy space where technical decisions meet human behavior.

CURRENT ROLE SUMMARY:

Computer Science Student working across data,
systems, and interfaces.

==================================================
IDENTITY HERO COMPOSITION
==================================================

Desktop:

- name and identity remain dominant;
- portrait remains large and editorial;
- portrait may overlap the identity composition slightly;
- body copy remains readable;
- education should become an integrated label, stamp,
  or attached dossier element;
- education must not appear as a large detached white card
  colliding with the portrait;
- use deliberate overlap rather than accidental overlap.

Recommended portrait and education relationship:

Option A:
- attach education as a label plate on one edge of the portrait frame;

Option B:
- place education as an offset stamp adjacent to the portrait;

Option C:
- integrate education into the identity metadata area
  rather than placing it directly beneath the portrait.

Choose the option that best fits the existing code and composition.

Do not preserve the current overlap if it harms readability.

==================================================
PORTRAIT POLISH
==================================================

Preserve the replaceable portrait architecture.

The portrait must remain:

- easy to replace with a real image;
- suitable for transparent cutout imagery;
- non-circular;
- non-corporate;
- hard outlined;
- hard-shadowed;
- compatible with photocopy, halftone, or duotone treatment.

Improve:

- relationship to surrounding text;
- intentional crop;
- size hierarchy;
- education placement;
- responsive behavior.

The placeholder label may remain development-only.

Do not insert a fake final portrait.

==================================================
ZONE 2 — ROLE SELECTOR
==================================================

The three roles should become a major visual feature,
not a small row of ordinary controls.

Roles:

- DATA EXPLORER
- INTERFACE DESIGNER
- SOFTWARE BUILDER

Preserve all Phase 3B interactions and unique hover personalities.

Improve their visual placement and scale.

Allowed:

- larger trigger surfaces;
- asymmetric sizing;
- staggered vertical placement;
- slight overlap;
- different widths;
- stronger hard shadows;
- stronger silhouette differences;
- deliberate rotation;
- editorial arrangement;
- controlled intrusion into adjacent space.

Suggested composition:

- DATA EXPLORER may be widest or most forward;
- INTERFACE DESIGNER may sit slightly higher;
- SOFTWARE BUILDER may sit slightly lower or offset;
- all three remain clearly related.

Do not:

- make them identical cards;
- place them inside a generic grid;
- turn them into pill tabs;
- remove their unique motion behavior;
- interfere with dialog opening.

Maintain:

- keyboard reachability;
- visible focus;
- minimum 44×44px targets;
- Enter and Space behavior;
- focus return after dialog close.

==================================================
ZONE 3 — CURRENT SNAPSHOT
==================================================

Use the currently empty lower area to create
a current-life snapshot.

Include:

CURRENT QUEST:

Figuring out where data, systems, and design collide—
then building something useful there.

CURRENT STATUS:

- Exploring data, machine learning, and computer vision.
- Building software systems.
- Designing interfaces for real users.
- Open to internships and collaborations.

INTERESTS:

- Fintech
- Data Visualization
- Machine Learning
- Computer Vision
- UI Systems
- Software Architecture

AVAILABILITY:

Fourth-year Computer Science student open to internship opportunities
in data, software engineering, fintech, and product design.

CONTACT:

Email:
fachhhhs.01@gmail.com

LinkedIn:
https://www.linkedin.com/in/hadyanfachri/

Instagram:
https://www.instagram.com/hfachrii/

GitHub:
https://github.com/fachhhh

==================================================
CURRENT SNAPSHOT VISUAL DIRECTION
==================================================

Do not render Current Quest, Current Status, Interests,
Availability, and Contact as four or five identical cards.

Use varied editorial patterns:

- horizontal strip;
- dossier label;
- stamped status;
- manifesto list;
- inline metadata;
- oversized availability statement;
- contact row;
- hard dividers;
- offset paper block;
- diagonal ribbon;
- compact mono annotations.

Recommended hierarchy:

CURRENT QUEST
- prominent short statement;
- may use a vertical accent line or ribbon.

CURRENT STATUS
- concise list;
- strong marker system;
- not a checklist card.

INTERESTS
- compact MetadataTag-style grouping;
- use approved accent colors;
- avoid generic pill appearance.

AVAILABILITY
- treat as a strong stamp, banner, or declaration;
- make it visually noticeable.

CONTACT
- keep text labels visible;
- do not use icons only;
- links remain keyboard accessible.

==================================================
VISUAL RHYTHM
==================================================

Create a deliberate rhythm:

large
→ small
→ large
→ dense
→ open
→ sharp ending

Use stronger variation in:

- font scale;
- line length;
- alignment;
- orientation;
- spacing;
- surface treatment;
- border thickness;
- shadow direction.

Allow controlled overlap:

- portrait with title;
- role selector with adjacent composition;
- Current Quest ribbon with section boundary;
- education stamp with portrait frame.

Do not overlap body paragraphs.

==================================================
BACKGROUND AND DECORATION
==================================================

The STATUS background may include:

- subtle grain;
- low-contrast editorial marks;
- faint oversized words;
- limited pattern fragments;
- numbering;
- registration marks;
- small arrows;
- dossier lines.

Do not:

- fill every empty space;
- add generic particles;
- add continuous background animation;
- add bright patterns behind long text;
- use decorative elements without a compositional purpose.

The page should feel lively,
not cluttered.

==================================================
ROLE DETAIL DIALOG PRESERVATION
==================================================

Do not rewrite RoleDetailDialog in Phase 3C.

Preserve:

- DATA EXPLORER content;
- INTERFACE DESIGNER content;
- SOFTWARE BUILDER content;
- chips;
- Wikipedia links;
- focus trap;
- Escape close;
- outside-click close;
- body scroll lock;
- focus return;
- star-pattern implementation;
- portal rendering.

Only make minor integration changes if the new role layout
requires updated positioning or trigger references.

Do not perform Phase 3D animation polish yet.

==================================================
RESPONSIVE REQUIREMENTS
==================================================

Verify at:

- 1440px
- 834px
- 390px

Desktop:

- use an asymmetric multi-zone composition;
- avoid a large empty lower-left area;
- portrait and education must not overlap accidentally;
- role selector must become a major focal element;
- current snapshot should visually complete the page.

Tablet:

- preserve hierarchy;
- reduce decoration before reducing information;
- portrait and identity may become a balanced two-block composition;
- role triggers may wrap deliberately;
- no collision.

Mobile:

- use a clear single-column reading flow;
- maintain strong scale contrast;
- portrait follows identity header;
- education stays attached or adjacent without overlap;
- role triggers stack with distinct silhouettes;
- Current Snapshot follows;
- contact links remain visible;
- minimum body text 16px;
- allow natural page scrolling;
- do not compress everything into tiny cards.

==================================================
ACCESSIBILITY
==================================================

Preserve and verify:

- semantic h1 for Hadyan Fachri;
- semantic headings;
- logical DOM order;
- keyboard navigation;
- visible focus states;
- role triggers remain real buttons;
- contact links remain accessible;
- text contrast remains WCAG AA;
- minimum touch target 44×44px;
- reduced-motion mode remains functional;
- no information only on hover.

Visual overlap must not produce confusing DOM or reading order.

==================================================
DEVELOPMENT REVIEW
==================================================

Preserve the development review switch:

- TITLE
- MENU
- STATUS
- COMPONENTS

Direct development switching may remain instant.

Do not make development controls part of the final STATUS composition.

==================================================
STRICT SCOPE
==================================================

Do not:

- implement Phase 3D;
- change Main Menu navigation logic;
- modify the Title Screen;
- modify Red Panel Collision;
- build QUESTS;
- build JOURNEY;
- build SKILL MAP;
- build ARCHIVE;
- build SAVE POINT;
- remove Component Showcase;
- add a new animation library;
- rewrite approved personal content;
- invent metrics or statistics;
- introduce gradients;
- introduce glassmorphism;
- introduce generic cards;
- add fake skill percentages.

==================================================
VISIBLE IMPLEMENTATION REQUIREMENT
==================================================

Do not only create unused components or styles.

The completed Phase 3C layout must be visibly rendered
in the active STATUS development view.

Before reporting completion:

1. confirm App renders the updated StatusScreen;
2. confirm no old layout branch remains active;
3. confirm all new snapshot content is visible;
4. confirm the enlarged role selector is visible;
5. confirm portrait and education no longer overlap incorrectly;
6. confirm RoleDetailDialog still opens from all three roles.

Do not report completion based only on TypeScript compilation.

==================================================
VERIFICATION
==================================================

Before finishing, verify:

1. Large empty space is resolved intentionally.
2. Portrait and education no longer collide.
3. Role triggers are larger and more expressive.
4. Current Quest is visible.
5. Current Status is visible.
6. Interests are visible.
7. Availability is visible.
8. Contact links are visible and functional.
9. All three role dialogs still open.
10. Escape and outside-click still close dialogs.
11. Focus still returns correctly.
12. No overflow at 1440px, 834px, and 390px.
13. STATUS visibly uses the new composition.
14. Component Showcase remains intact.
15. TypeScript build is clean.
16. Runtime and browser console are clean.

==================================================
FINAL REPORT
==================================================

At the end, report:

1. files created;
2. files modified;
3. visible layout changes;
4. portrait and education fix;
5. role selector enlargement;
6. Current Snapshot implementation;
7. responsive behavior;
8. accessibility preservation;
9. manual visible interactions verified;
10. any deviation from this specification.

Stop after completing Phase 3C.

Do not begin Phase 3D automatically.