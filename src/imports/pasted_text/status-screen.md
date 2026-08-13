Proceed with Phase 3A: build the complete STATUS destination screen.

Work in the current project state.

Preserve all approved work:

- Title Screen
- Main Menu
- Red Panel Collision transition
- Back transition
- Component Showcase
- development review switch
- all design tokens
- all reusable components
- existing typography, colors, borders, shadows, textures, and motion language
- keyboard, focus, responsive, and reduced-motion behavior

Do not redesign unrelated screens.

==================================================
GOAL
==================================================

Create the full STATUS destination screen.

STATUS is a personal character dossier showing who Hadyan is now
at the intersection of data, systems, and interfaces.

It must not look like:

- a CV page
- a generic About Me page
- a dashboard
- a SaaS profile
- a fake RPG stats screen
- a collection of percentage bars

==================================================
ROUTING / NAVIGATION
==================================================

When STATUS is selected in Main Menu and confirmed with:

- Enter
- Space
- mouse click

open the STATUS destination screen.

Do not open STATUS merely on hover or Arrow navigation.

Selection behavior remains:

- menu selection changes the right-side preview
- confirmation opens the destination screen

Add a visible BackControl on STATUS.

Back behavior:

- click returns to Main Menu
- Escape returns to Main Menu
- restore STATUS as selected
- return focus to STATUS
- use a dedicated return transition
- support reduced motion

Do not use the Red Panel Collision transition here.

==================================================
STATUS TRANSITION CONCEPT
==================================================

Transition name:

PORTRAIT EXPANSION

Forward sequence:

1. STATUS selected item confirms with pressed feedback.
2. The red selected-state line stretches outward.
3. Non-selected menu items shift or compress left.
4. The right-side portrait moves forward and enlarges.
5. The portrait frame expands into the STATUS composition.
6. STATUS title and identity content enter with impact and overshoot.
7. Supporting content enters in short staggered groups.
8. Everything recoils once and settles.

Motion character:

- bumpy
- directional
- controlled
- one overshoot
- one recoil
- not jelly-like
- no fade-only transition

Target duration:

650ms–850ms

Reduced motion:

- immediate switch or maximum 120ms opacity
- preserve focus
- no panel expansion
- no large scale movement

==================================================
STATUS CONTENT
==================================================

Use the following real content.

FULL NAME:
Hadyan Fachri

EDUCATION:
Computer Science
Universitas Indonesia

PRIMARY IDENTITY:
DATA, SYSTEMS + INTERFACES

SHORT BIO:

I like finding patterns in data, building the systems behind them,
and questioning whether the interface actually makes sense for
the people using it.

Right now, I’m exploring fintech, machine learning, computer vision,
and the messy space where technical decisions meet human behavior.

CURRENT ROLE:

Computer Science Student
working across data, systems, and interfaces.

ROLE LABELS:

DATA EXPLORER
INTERFACE DESIGNER
SOFTWARE BUILDER

CURRENT QUEST:

Figuring out where data, systems, and design collide—
then building something useful there.

CURRENT STATUS:

Exploring data, machine learning, and computer vision.
Building software systems.
Designing interfaces for real users.
Open to internships and collaborations.

INTERESTS:

Fintech
Data Visualization
Machine Learning
Computer Vision
UI Systems
Software Architecture

AVAILABILITY:

Fourth-year Computer Science student
open to internship opportunities in data,
software engineering, fintech, and product design.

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
STATUS INFORMATION ARCHITECTURE
==================================================

Organize the STATUS screen into these areas:

1. STATUS header / section identifier
2. Identity block
3. Portrait area
4. Education
5. Short bio
6. Current role
7. Three interactive role labels
8. Current quest
9. Current status
10. Interests
11. Availability
12. Contact links

Do not place all information inside identical cards.

Use a personal dossier / editorial profile composition.

==================================================
COMPOSITION
==================================================

Desktop direction:

LEFT / CENTER:
- section label
- HADYAN FACHRI
- DATA, SYSTEMS + INTERFACES
- bio
- role area

RIGHT:
- large replaceable portrait
- education or current quest metadata
- supporting editorial labels

LOWER SECTION:
- current status
- interests
- availability
- contact links

Use:

- asymmetric composition
- hard borders
- hard offset shadows
- subtle grain
- dark and paper surfaces
- controlled red and yellow accents
- visible information hierarchy
- irregular editorial grouping

Do not use:

- repeated card grids
- rounded profile cards
- centered biography
- percentage stats
- radar charts
- generic profile modules

==================================================
PORTRAIT
==================================================

Reuse or extend the existing replaceable portrait system.

The STATUS page portrait must:

- be easy to replace later
- support transparent-background cutout
- use hard outline
- use hard offset shadow
- support black-and-white, duotone, or photocopy treatment
- remain prominent
- not look like a circular avatar
- not look corporate

Keep a development-only placeholder label until the final photo is added.

On mobile:

- move portrait below the identity header
- preserve intentional crop
- do not obstruct text
- do not hide the role area

==================================================
ROLE LABELS
==================================================

Create the three role labels as interactive triggers:

- DATA EXPLORER
- INTERFACE DESIGNER
- SOFTWARE BUILDER

For Phase 3A:

- implement their placement
- implement keyboard reachability
- implement basic hover, focus, pressed, and selected states
- clicking may open a temporary basic detail panel or development placeholder
- do not fully polish the final overlay in this phase

The final role motion and detailed overlay will be completed in Phase 3B.

Keep the component structure ready for Phase 3B.

==================================================
CONTACT LINKS
==================================================

Display:

- Email
- LinkedIn
- Instagram
- GitHub

Requirements:

- external links open in a new tab where appropriate
- email uses mailto
- visible hover and focus states
- no default browser blue styling
- clear accessible labels
- do not hide contact behind icons only

==================================================
RESPONSIVE
==================================================

Verify at:

- 1440px
- 834px
- 390px

Desktop:
- asymmetric dossier layout
- portrait prominent
- role labels visible without scrolling when reasonably possible

Tablet:
- preserve hierarchy
- reduce decoration before reducing text
- prevent portrait collision

Mobile:
- single-column reading flow
- portrait below identity
- role labels stacked vertically
- contact links readable
- no text below existing mobile token sizes
- allow vertical scrolling
- reduce motion distance by 30%–50%

==================================================
ACCESSIBILITY
==================================================

Required:

- semantic h1 for Hadyan Fachri
- semantic section headings
- keyboard-reachable role labels
- visible focus states
- BackControl accessible
- Escape returns to Main Menu
- focus returns to STATUS
- external links labeled clearly
- minimum 44×44px targets
- no information only available on hover
- reduced-motion behavior supported

==================================================
STRICT BANS
==================================================

Do not:

- build QUESTS
- build JOURNEY
- build SKILL MAP
- build ARCHIVE
- build SAVE POINT
- redesign Title Screen
- redesign Main Menu
- remove Component Showcase
- add new animation libraries
- add gradients
- add glassmorphism
- add rounded SaaS cards
- add fake skill percentages
- invent new personal data

==================================================
DEVELOPMENT REVIEW
==================================================

Expand the development review switch to include:

- TITLE
- MENU
- STATUS
- COMPONENTS

Direct development switching may remain instant.

Production navigation must still use:

- PRESS START transition
- Main Menu selection
- STATUS confirmation
- Portrait Expansion transition

==================================================
VERIFICATION
==================================================

Before finishing, verify:

1. STATUS opens only after confirmation.
2. Back and Escape return to Main Menu.
3. STATUS remains selected after returning.
4. Focus moves correctly.
5. All supplied real content is present.
6. No text overflow at 1440px, 834px, and 390px.
7. Portrait placeholder is replaceable.
8. Role labels are interactive and ready for Phase 3B.
9. Contact links work.
10. Reduced-motion mode works.
11. Component Showcase remains intact.
12. TypeScript build is clean.
13. Runtime and browser console are clean.

==================================================
FINAL REPORT
==================================================

Report:

1. files created
2. files modified
3. STATUS layout implemented
4. supplied content used
5. Portrait Expansion transition
6. role-label structure prepared
7. contact-link behavior
8. responsive behavior
9. accessibility behavior
10. reduced-motion behavior
11. any deviation from this specification

Stop after completing Phase 3A.

Do not begin Phase 3B automatically.