Proceed with Phase 3B: fully polish the interactive role module
inside the existing STATUS destination screen.

Work in the current project state.

Preserve:

- Title Screen
- Main Menu
- STATUS layout
- Portrait Expansion transition
- Component Showcase
- development review switch
- all existing tokens
- all approved content
- all responsive behavior
- all accessibility behavior

Do not redesign the full STATUS screen.

Focus only on:

- DATA EXPLORER
- INTERFACE DESIGNER
- SOFTWARE BUILDER
- their hover/focus motion
- their selected states
- their role-detail overlay

==================================================
GOAL
==================================================

Turn the three role labels into the signature interaction
of the STATUS screen.

Each role label must:

- have a unique motion personality
- share the same visual DNA
- respond to mouse and keyboard
- open an explanatory overlay on the same page
- never navigate to a new route

Use a dedicated component structure such as:

- RoleSelector
- RoleTrigger
- RoleDetailDialog
- RoleDetailOverlay

==================================================
ROLE TRIGGER VISUALS
==================================================

The role labels must not look like:

- plain text
- generic buttons
- identical cards
- soft pills
- SaaS tabs

Use:

- hard outlines
- title-screen-style hard shadows
- asymmetrical shapes
- offset layers
- slight rotation where appropriate
- impact lines
- editorial label composition
- visible active state

Each trigger must have:

- default
- hover
- focused
- pressed
- selected
- overlay-open state

==================================================
UNIQUE MOTION PERSONALITY
==================================================

DATA EXPLORER

Motion concept:
PATTERN PULSE

On hover/focus:

- marker enters from the left
- one subtle heartbeat pulse
- hard shadow shifts
- a scan-like line travels once
- text overshoots slightly and settles

Do not loop continuously.

INTERFACE DESIGNER

Motion concept:
FRAME SHIFT

On hover/focus:

- surrounding frame expands
- underline or edge line draws quickly
- label rises slightly
- front and back layers misalign briefly
- everything snaps back into alignment

SOFTWARE BUILDER

Motion concept:
BLOCK ASSEMBLY

On hover/focus:

- back layers shift into place
- shadow lands downward
- label compresses once
- structural corner pieces or blocks align
- final state feels constructed

All three must use:

- impact
- overshoot
- recoil
- settle

Avoid:

- continuous animation
- jelly motion
- excessive shaking
- identical hover motion

==================================================
HEARTBEAT RULE
==================================================

Heartbeat is allowed for DATA EXPLORER.

Rules:

- trigger only on hover, focus, or selected state
- maximum two beats
- no permanent idle loop
- stop in reduced-motion mode
- scale range must remain subtle
- do not distort text readability

Suggested scale:

1 → 1.03 → 0.99 → 1.02 → 1

==================================================
OPEN BEHAVIOR
==================================================

Click, Enter, or Space opens a role detail overlay.

Do not:

- change route
- navigate away
- open a destination page
- replace the STATUS screen

Use a dialog / dossier overlay.

Preferred component name:

RoleDetailDialog

==================================================
OVERLAY VISUAL DIRECTION
==================================================

The overlay must feel like:

- a role dossier
- a JRPG information panel
- a 90s editorial insert
- a graphic document laid over the STATUS screen

It must not feel like:

- a generic white modal
- a browser alert
- a SaaS dialog
- a rounded card
- a glass panel

Use:

- dark backdrop
- irregular or skewed panel silhouette
- hard paper or ink border
- hard red or yellow offset shadow
- asymmetric title area
- low-contrast dark star-pattern background
- optional grain
- strong readable hierarchy
- visible close control

The panel silhouette should not be a plain rectangle only.

Allow:

- clipped corners
- offset frame
- irregular edge
- diagonal title plate
- starburst accent
- overlapping border layers

Keep the content area readable.

==================================================
OVERLAY STRUCTURE
==================================================

Each overlay contains:

1. Overline:
   CURRENT ROLE or ROLE DOSSIER

2. Main role title

3. Two story-like paragraphs

4. POSSIBLE FOCUS

5. MetadataTag / StatusStamp chips

6. RELATED TOPICS

7. External links

8. Close control

==================================================
DATA EXPLORER CONTENT
==================================================

Title:
DATA EXPLORER

Paragraph 1:

I like finding patterns in messy information, asking questions through
data, and turning raw input into something useful. What interests me most
is not just collecting numbers, but understanding what they reveal—about
behavior, decisions, and the systems behind them.

Paragraph 2:

Lately, I’ve been exploring areas like machine learning, computer vision,
and data visualization, especially where data can support more meaningful
products and better decision-making.

Possible Focus:

- Data Science
- Machine Learning
- Computer Vision
- Data Visualization
- Data Analysis

Related Topics:

- Data Science
  https://en.wikipedia.org/wiki/Data_science

- Machine Learning
  https://en.wikipedia.org/wiki/Machine_learning

- Computer Vision
  https://en.wikipedia.org/wiki/Computer_vision

- Data Visualization
  https://en.wikipedia.org/wiki/Data_visualization

==================================================
INTERFACE DESIGNER CONTENT
==================================================

Title:
INTERFACE DESIGNER

Paragraph 1:

I care about how people understand and use a product—especially whether
the design actually makes sense for the people it is meant for. For me,
interface design is not only about making things look good, but about
making them feel clear, intentional, and usable.

Paragraph 2:

I’m especially interested in how visual structure, hierarchy, and
interaction can reduce confusion, guide behavior, and help a product
connect better with its audience.

Possible Focus:

- UI Design
- UX Design
- Design Systems
- Interaction Design
- Information Architecture

Related Topics:

- User Interface
  https://en.wikipedia.org/wiki/User_interface

- User Experience
  https://en.wikipedia.org/wiki/User_experience

- Design System
  https://en.wikipedia.org/wiki/Design_system

- Information Architecture
  https://en.wikipedia.org/wiki/Information_architecture

==================================================
SOFTWARE BUILDER CONTENT
==================================================

Title:
SOFTWARE BUILDER

Paragraph 1:

I enjoy building the logic and structure behind products, from frontend
behavior to backend systems and software architecture. I like
understanding how things work underneath the surface, then translating
that structure into something functional and maintainable.

Paragraph 2:

What excites me most is the bridge between technical systems and
user-facing products—where architecture, implementation, and experience
all have to work together.

Possible Focus:

- Software Engineering
- Frontend
- Backend
- Software Architecture
- System Design

Related Topics:

- Software Engineering
  https://en.wikipedia.org/wiki/Software_engineering

- Software Architecture
  https://en.wikipedia.org/wiki/Software_architecture

- Front-end Web Development
  https://en.wikipedia.org/wiki/Front-end_web_development

- Back-end
  https://en.wikipedia.org/wiki/Backend

==================================================
CHIP SYSTEM
==================================================

Reuse the existing MetadataTag and StatusStamp visual system.

Do not create generic pills.

Possible Focus chips may use:

- different approved accent colors
- hard borders
- subtle rotation
- irregular spacing
- compact editorial grouping

Maintain readability.

Chips do not all need to be links.

==================================================
STAR PATTERN
==================================================

Add a dark star-pattern texture inside the overlay body.

Requirements:

- custom or CSS-generated
- low contrast
- dark charcoal / ink tones
- behind content
- subtle enough for long reading
- no bright repeating white stars
- no direct Persona asset copying
- maximum two texture types in the panel
- optional grain may be the second texture

Add a darker reading surface behind paragraphs when necessary.

==================================================
OVERLAY OPEN STORYBOARD
==================================================

Target duration:

420ms–560ms

Stage 1 — Trigger impact
0ms–80ms

- role trigger compresses
- shadow shifts
- selected accent activates

Stage 2 — Backdrop
60ms–160ms

- dark backdrop appears
- no blur-heavy glass effect
- STATUS remains visible behind it

Stage 3 — Panel slam
100ms–300ms

- panel enters from an angle or lateral direction
- panel overshoots by 4%–8%
- hard shadow lands slightly later

Stage 4 — Title lock
220ms–360ms

- overline appears
- title slams into position
- one recoil

Stage 5 — Story reveal
280ms–440ms

- paragraph area appears as one grouped block
- do not animate each sentence
- no typewriter effect

Stage 6 — Chip cascade
360ms–520ms

- Possible Focus chips enter with 25ms–45ms stagger
- Related Topics follows
- close control becomes fully active

==================================================
OVERLAY CLOSE STORYBOARD
==================================================

Target duration:

260ms–380ms

1. Chips compress or reduce emphasis.
2. Panel shifts toward its exit direction.
3. Panel exits.
4. Backdrop disappears.
5. Focus returns to triggering role.
6. Trigger returns to selected or focused state.

Do not fade everything simultaneously.

==================================================
ROLE SWITCHING INSIDE OVERLAY
==================================================

Optional only if simple and stable:

Allow switching to another role without closing the overlay.

If implemented:

- title plate changes
- content replaces with directional motion
- no full panel exit
- focus remains controlled
- role tabs remain keyboard accessible

Do not implement this if it risks instability.

A stable close-and-reopen behavior is preferred over a fragile
multi-role overlay.

==================================================
LINK BEHAVIOR
==================================================

Related Topic links:

- open in a new tab
- use rel="noreferrer noopener"
- have visible external-link affordance
- have custom hover and focus styles
- do not use default browser blue
- remain readable over the pattern
- include accessible labels

==================================================
ACCESSIBILITY
==================================================

Required:

- role triggers use real buttons
- Enter and Space open
- dialog semantics
- aria-modal="true"
- accessible dialog title
- Escape closes
- outside click closes
- focus trap while open
- close control keyboard reachable
- focus returns to triggering role
- all external links keyboard reachable
- no hover-only information
- visible focus rings
- body scroll managed while open

==================================================
REDUCED MOTION
==================================================

When reduced motion is enabled:

- remove heartbeat
- remove scan
- remove frame misalignment
- remove block assembly motion
- open panel instantly or within 120ms
- close panel instantly or within 120ms
- preserve selection feedback
- preserve focus behavior
- preserve all information

==================================================
RESPONSIVE
==================================================

Desktop:

- overlay may occupy 60%–75% of viewport
- allow asymmetric silhouette
- chips may wrap editorially

Tablet:

- reduce decorative layers
- preserve title and reading width
- avoid overflow

Mobile:

- overlay becomes near-full-screen
- preserve close control
- body text remains at least 16px
- chips wrap vertically or into multiple lines
- allow internal scrolling
- star pattern remains subtle
- do not preserve desktop skew if it harms readability

==================================================
STRICT SCOPE
==================================================

Do not:

- redesign the overall STATUS layout
- build any other destination screen
- modify Title Screen
- modify Main Menu beyond required integration
- remove Component Showcase
- add new animation libraries
- add direct Persona artwork
- introduce glassmorphism
- introduce generic modal styling
- add unrelated copy

==================================================
VERIFICATION
==================================================

Before finishing, verify:

1. All three role triggers are visually distinct.
2. Hover and keyboard focus both work.
3. Heartbeat does not loop permanently.
4. Each role opens the correct content.
5. Overlay does not change route.
6. Escape closes.
7. Outside click closes.
8. Focus is trapped.
9. Focus returns to the correct trigger.
10. All chips render correctly.
11. All external links work.
12. Star texture does not reduce readability.
13. Mobile overlay is usable.
14. Reduced motion works.
15. TypeScript build is clean.
16. Runtime and console are clean.
17. Existing screens remain intact.

==================================================
FINAL REPORT
==================================================

Report:

1. files created
2. files modified
3. role-trigger component structure
4. unique motion for each role
5. overlay component structure
6. content implemented
7. chip system reused
8. star-pattern implementation
9. external-link behavior
10. open and close choreography
11. accessibility behavior
12. responsive behavior
13. reduced-motion behavior
14. any deviation from this specification

Stop after completing Phase 3B.