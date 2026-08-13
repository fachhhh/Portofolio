# PORTFOLIO DESIGN SYSTEM
## JRPG Menu × 90s Editorial × Neo-Brutalist Personal Web

**Version:** 1.0  
**Status:** Foundation  
**Primary medium:** Personal portfolio website  
**Design principle:** Be yourself. Be as brutal, expressive, and unpredictable as needed—without allowing information to become unclear.

---

# 1. CREATIVE MANIFESTO

## 1.1 Core statement

This portfolio is not a conventional professional landing page.

It is a personal interactive work that presents identity, projects, skills, and experience through a visual language inspired by:

- JRPG menu systems
- expressive transition choreography
- 1990s music and editorial graphics
- imperfect print textures
- neo-brutalist composition
- title cards, zines, posters, magazines, and game interfaces

The site may be loud, asymmetrical, rough, animated, playful, surprising, and visually aggressive.

However:

> Information must survive the chaos.

Every visual decision may be experimental, but important information must remain readable, discoverable, and understandable.

---

## 1.2 Personality

The experience should feel:

- personal
- energetic
- playful
- nostalgic
- raw
- imperfect
- expressive
- game-like
- handcrafted
- unpredictable
- intentional

The experience should not feel:

- corporate
- sterile
- polished SaaS
- luxury minimal
- glassmorphic
- generic portfolio-template
- neon cyberpunk
- over-produced
- AI-generated
- trend-chasing without purpose

---

## 1.3 Non-negotiable principles

### P1 — Be expressive before being safe
The website must reflect personal taste, not generic recruiter expectations.

### P2 — Information must survive the chaos
Every section must still communicate its purpose clearly.

### P3 — Every strange choice must feel intentional
Randomness must be designed. Avoid meaningless visual noise.

### P4 — Consistency does not mean uniformity
Each section may use a different composition, but all sections must share the same visual DNA.

### P5 — Motion is navigation
Animation must communicate direction, selection, hierarchy, or state—not merely decorate.

### P6 — Brutal does not mean inaccessible
Keyboard use, contrast, mobile usability, reduced motion, and semantic structure remain mandatory.

### P7 — No direct imitation
Take inspiration from JRPG motion and menu logic, but never recreate Persona branding, proprietary UI, icons, fonts, characters, or exact compositions.

---

# 2. BRAND POSITIONING

## 2.1 Portfolio role

The portfolio presents a hybrid identity:

- UI/UX Designer
- Product Designer
- Front-end / UI Engineer
- Creative Technologist
- Software Builder

The website itself acts as both:

1. a portfolio container;
2. a demonstration of visual direction, interaction design, and frontend execution.

---

## 2.2 Suggested one-line description

Choose one and adapt it later:

### Option A
**I design interfaces, build systems, and turn strange ideas into usable digital products.**

### Option B
**Designer by instinct, builder by necessity, always experimenting.**

### Option C
**I make digital products that are useful, expressive, and unapologetically personal.**

### Option D
**Product design, frontend engineering, and visual experiments—held together with intent.**

Avoid generic phrases such as:

- “I craft delightful digital experiences.”
- “Passionate designer creating meaningful solutions.”
- “Turning ideas into pixel-perfect experiences.”
- “Innovative creative thinker.”

---

# 3. VISUAL DNA

The design language combines five layers.

## 3.1 JRPG menu logic

Use JRPG conventions for:

- strong selected states
- menu hierarchy
- section transitions
- status screens
- quest logs
- skill maps
- save-point metaphors
- state-based interface behavior

Do not copy specific game assets.

---

## 3.2 90s editorial graphics

Use:

- oversized typography
- irregular title placement
- cropped photography
- starbursts
- hard outlines
- rough halftone
- imperfect paper texture
- scanned grain
- misregistration
- bold primary colors
- title-card composition

---

## 3.3 Neo-brutalist structure

Use:

- hard borders
- visible hierarchy
- rectangular surfaces
- asymmetric layouts
- overlapping layers
- strong contrast
- intentional visual tension
- low or zero corner radius

---

## 3.4 Handmade imperfection

Use controlled imperfections:

- 1–3 px positional offsets
- texture overlays
- imperfect masks
- slight letter rotation
- rough image crops
- uneven underline strokes
- duplicated shadow layers
- offset outlines

Do not degrade body-text readability.

---

## 3.5 Contemporary usability

Under the expressive visual layer, retain:

- clear focus states
- predictable links
- readable body typography
- visible active navigation
- semantic structure
- accessible contrast
- responsive behavior
- reduced-motion support

---

# 4. DESIGN TOKEN SYSTEM

Use Figma Variables with the following collections:

1. `Primitive`
2. `Semantic`
3. `Component`
4. `Motion`
5. `Responsive`

Create two color modes:

- `Default`
- `High Contrast`

Optional future mode:

- `Night Remix`

---

# 5. COLOR SYSTEM

## 5.1 Primary palette

### Ink

| Token | Hex | Usage |
|---|---:|---|
| `ink/950` | `#0A090B` | main background, heavy text |
| `ink/900` | `#151216` | dark panels |
| `ink/800` | `#242025` | secondary dark surface |
| `ink/700` | `#373038` | disabled dark |

### Paper

| Token | Hex | Usage |
|---|---:|---|
| `paper/50` | `#FFF8E8` | main light surface |
| `paper/100` | `#F6EBCF` | secondary paper |
| `paper/200` | `#E7D9B8` | muted surface |
| `paper/300` | `#CBBE9E` | disabled surface |

### Signal Red

| Token | Hex | Usage |
|---|---:|---|
| `red/500` | `#EF2B1F` | primary impact color |
| `red/600` | `#C91B15` | pressed / dark accent |
| `red/300` | `#FF6B5E` | highlight |

### Signal Yellow

| Token | Hex | Usage |
|---|---:|---|
| `yellow/400` | `#FFC928` | titles, selected item |
| `yellow/500` | `#EFAF00` | pressed state |
| `yellow/200` | `#FFE68A` | soft highlight |

### Electric Blue

| Token | Hex | Usage |
|---|---:|---|
| `blue/500` | `#1677FF` | secondary accent |
| `blue/600` | `#0759C7` | pressed |
| `blue/300` | `#63A8FF` | highlight |

### Acid Green

| Token | Hex | Usage |
|---|---:|---|
| `green/400` | `#A7E22E` | success, active status |
| `green/500` | `#7FB414` | pressed |

### Hot Pink — optional

| Token | Hex | Usage |
|---|---:|---|
| `pink/500` | `#F43DB6` | occasional section identity |
| `pink/600` | `#C51C8B` | pressed |

---

## 5.2 Semantic colors

| Semantic token | Default value |
|---|---|
| `bg/base` | `ink/950` |
| `bg/surface` | `paper/50` |
| `bg/surface-dark` | `ink/900` |
| `bg/muted` | `paper/100` |
| `text/primary-on-dark` | `paper/50` |
| `text/secondary-on-dark` | `paper/300` |
| `text/primary-on-light` | `ink/950` |
| `text/secondary-on-light` | `ink/700` |
| `border/strong` | `ink/950` |
| `border/light` | `paper/50` |
| `accent/primary` | `red/500` |
| `accent/secondary` | `yellow/400` |
| `accent/tertiary` | `blue/500` |
| `status/success` | `green/400` |
| `status/warning` | `yellow/400` |
| `status/error` | `red/500` |
| `focus/ring` | `blue/300` |
| `selection/bg` | `yellow/400` |
| `selection/text` | `ink/950` |

---

## 5.3 Color usage rules

- Use a maximum of three dominant colors in one screen.
- Dark background + paper text should be the default.
- Red and yellow are impact colors, not page backgrounds for long reading.
- Blue may distinguish technical or system-oriented content.
- Pink should appear rarely and intentionally.
- Avoid gradients as a default treatment.
- Gradient is allowed only when it resembles analog print, light leak, or intentional image treatment.
- Never use generic purple-blue SaaS gradients.

---

# 6. TYPOGRAPHY SYSTEM

Use three typography roles.

## 6.1 Display type

Purpose:

- section titles
- title cards
- selected menu labels
- project names
- large visual statements

Recommended free fonts:

- **Archivo Black**
- **Anton**
- **Bowlby One SC**
- **Bebas Neue**
- **League Gothic**

Preferred default:

> **Archivo Black**

Characteristics:

- heavy
- compact
- readable
- strong enough for outline and texture
- works in uppercase

---

## 6.2 UI type

Purpose:

- menu labels
- metadata
- buttons
- tabs
- status labels
- interface text

Recommended:

- **Space Grotesk**
- **Archivo**
- **Inter Tight**
- **IBM Plex Sans Condensed**

Preferred default:

> **Space Grotesk**

---

## 6.3 Body type

Purpose:

- case-study text
- project explanation
- captions
- longer reading

Recommended:

- **IBM Plex Sans**
- **Source Sans 3**
- **Atkinson Hyperlegible**
- **Inter**

Preferred default:

> **IBM Plex Sans**

Optional editorial serif accent:

- **Bodoni Moda**
- **DM Serif Display**
- **Libre Caslon Display**

Use the serif accent only for short phrases, credits, or title-card subtitles.

---

## 6.4 Monospace type

Purpose:

- technical metadata
- version labels
- coordinates
- dates
- project status
- debug-style microcopy

Recommended:

> **IBM Plex Mono**

---

## 6.5 Type scale — desktop

| Style | Size | Line height | Weight | Tracking |
|---|---:|---:|---:|---:|
| `display/mega` | 120 px | 0.82 | 900 | -4% |
| `display/xl` | 88 px | 0.86 | 900 | -3% |
| `display/lg` | 64 px | 0.9 | 900 | -2% |
| `display/md` | 48 px | 0.95 | 800 | -1% |
| `heading/xl` | 40 px | 1.0 | 800 | -1% |
| `heading/lg` | 32 px | 1.05 | 750 | -0.5% |
| `heading/md` | 24 px | 1.15 | 700 | 0 |
| `heading/sm` | 20 px | 1.2 | 700 | 0 |
| `body/lg` | 20 px | 1.55 | 450 | 0 |
| `body/md` | 16 px | 1.6 | 450 | 0 |
| `body/sm` | 14 px | 1.5 | 450 | 0 |
| `ui/lg` | 22 px | 1.0 | 700 | 2% |
| `ui/md` | 16 px | 1.0 | 700 | 4% |
| `ui/sm` | 13 px | 1.0 | 700 | 8% |
| `caption` | 12 px | 1.35 | 500 | 4% |
| `mono` | 12 px | 1.4 | 500 | 3% |

---

## 6.6 Type scale — mobile

| Style | Size |
|---|---:|
| `display/mega` | 64 px |
| `display/xl` | 52 px |
| `display/lg` | 44 px |
| `display/md` | 36 px |
| `heading/xl` | 32 px |
| `heading/lg` | 28 px |
| `heading/md` | 22 px |
| `body/lg` | 18 px |
| `body/md` | 16 px |
| `body/sm` | 14 px |
| `ui/lg` | 18 px |
| `ui/md` | 15 px |

---

## 6.7 Typography rules

- Display text may overlap shapes, but not body copy.
- Use uppercase selectively, not for long paragraphs.
- Body text maximum width: 65–72 characters.
- Minimum body size: 16 px on mobile.
- Avoid centered long-form text.
- Allow title rotation up to ±4°.
- Allow individual letters to shift only in display treatments.
- Never distort body copy.
- Italic may indicate motion, tension, or annotation.
- Underline should look intentional and graphic, not like default browser styling.

---

# 7. SPACING SYSTEM

Use a 4 px base unit.

| Token | Value |
|---|---:|
| `space/0` | 0 |
| `space/1` | 4 px |
| `space/2` | 8 px |
| `space/3` | 12 px |
| `space/4` | 16 px |
| `space/5` | 20 px |
| `space/6` | 24 px |
| `space/8` | 32 px |
| `space/10` | 40 px |
| `space/12` | 48 px |
| `space/16` | 64 px |
| `space/20` | 80 px |
| `space/24` | 96 px |
| `space/32` | 128 px |
| `space/40` | 160 px |

Spacing may look irregular visually, but it should still use this token system.

Intentional irregularity examples:

- 24 px + 3 px offset
- 48 px + overlapping shape
- 64 px section gap with title intruding 20 px into the next block

Do not use arbitrary values repeatedly.

---

# 8. GRID AND LAYOUT

## 8.1 Desktop grid

- Frame reference: 1440 px
- Columns: 12
- Gutter: 24 px
- Side margin: 48 px
- Maximum content width: 1344 px

## 8.2 Wide desktop

- Frame reference: 1920 px
- Content max width: 1600 px
- Side margin: auto
- Decorative elements may extend beyond content bounds.

## 8.3 Tablet

- Frame reference: 768–1024 px
- Columns: 8
- Gutter: 20 px
- Side margin: 24 px

## 8.4 Mobile

- Frame reference: 390 px
- Columns: 4
- Gutter: 12 px
- Side margin: 16 px

---

## 8.5 Layout principles

- Use asymmetry, not randomness.
- Important content must align to an invisible grid.
- Decorative elements may break the grid.
- Primary action should remain visually dominant.
- Avoid repeating the same card grid in every section.
- Each section may have its own composition.
- Maintain one clear reading path per screen.
- Use overlap to create depth, not to hide essential content.

---

# 9. SHAPE LANGUAGE

Primary shapes:

- hard rectangle
- skewed rectangle
- starburst
- diagonal ribbon
- torn-paper strip
- capsule only for tiny status labels
- rough circle or stamp
- irregular image mask
- hexagon for skill nodes
- offset outline frame

---

## 9.1 Radius

| Token | Value |
|---|---:|
| `radius/none` | 0 px |
| `radius/sm` | 2 px |
| `radius/md` | 4 px |
| `radius/pill` | 999 px |

Default component radius:

> 0–4 px

Avoid:

- rounded-xl
- rounded-2xl
- soft SaaS cards
- excessive pills

---

## 9.2 Borders

| Token | Value |
|---|---:|
| `border/thin` | 1 px |
| `border/default` | 2 px |
| `border/strong` | 4 px |
| `border/impact` | 6 px |

Default:

- dark surface: 2 px paper border
- light surface: 2–4 px ink border

Use imperfect doubled outlines selectively.

---

# 10. SHADOWS AND DEPTH

Avoid soft ambient shadows.

Use hard offset shadows.

| Token | Value |
|---|---|
| `shadow/xs` | `2px 2px 0` |
| `shadow/sm` | `4px 4px 0` |
| `shadow/md` | `8px 8px 0` |
| `shadow/lg` | `14px 14px 0` |
| `shadow/negative` | `-6px 6px 0` |

Possible shadow colors:

- ink
- red
- yellow
- blue

Rules:

- Shadow should feel printed, cut out, or displaced.
- Do not use blurred shadows for primary components.
- Blur may be used only for image glow, projector light, or deliberate analog effects.

---

# 11. TEXTURE SYSTEM

Use texture as a separate layer.

## 11.1 Texture types

### Grain
- fine monochrome noise
- opacity: 3–8%
- blend: multiply or overlay
- applied globally or to images

### Paper
- subtle fibers
- opacity: 6–15%
- used on paper surfaces

### Halftone
- dot pattern
- used on large shapes or image shadows
- never behind long body text

### Photocopy
- high contrast
- rough edges
- crushed blacks
- used for project thumbnails or portraits

### Misregistration
- red/blue channel offset
- 1–4 px
- used on selected state or transition frame

### Scanline
- rare
- subtle
- avoid generic CRT styling

---

## 11.2 Texture rules

- Maximum two texture types visible in one component.
- Texture must not lower text contrast.
- Do not texture every element equally.
- Keep body-reading surfaces relatively clean.
- Texture should reinforce hierarchy.

---

# 12. IMAGE SYSTEM

## 12.1 Image treatment

Primary treatment:

- hard crop
- 4:3, 3:2, or custom editorial ratio
- grain overlay
- slightly crushed contrast
- optional duotone
- optional hard outline
- optional torn-edge mask
- optional misregistration shadow

---

## 12.2 Project imagery

Each project should have:

- one primary hero image
- one interface overview
- one process image
- one detail crop
- optional artifact or sketch

Avoid:

- generic laptop mockups everywhere
- repeated floating device renders
- stock 3D blobs
- excessive browser-frame mockups

Use raw screenshots when they communicate the work better.

---

## 12.3 Portrait treatment

Possible treatments:

- high-contrast black and white
- posterized duotone
- photocopied texture
- image cutout with hard offset color shadow
- contact-sheet composition
- cropped close-up

The portrait must look personal rather than corporate.

---

# 13. ICONOGRAPHY

Use two icon categories.

## 13.1 Utility icons

For:

- close
- back
- external link
- email
- GitHub
- LinkedIn
- sound
- motion preferences

Style:

- simple
- 1.5–2 px stroke
- square or sharp
- no decorative gradients

## 13.2 World icons

For:

- status
- quest
- skill
- journey
- save point
- archive

Style:

- custom
- geometric
- bold
- may use filled shapes
- should share a consistent silhouette system

Do not mix multiple unrelated icon packs.

---

# 14. MOTION SYSTEM

Motion character:

- snappy
- bumpy
- directional
- imperfect
- layered
- expressive
- never floaty
- never slow luxury

---

## 14.1 Duration tokens

| Token | Value | Usage |
|---|---:|---|
| `motion/instant` | 80 ms | tiny feedback |
| `motion/quick` | 140 ms | hover, press |
| `motion/standard` | 240 ms | small UI state |
| `motion/section` | 480 ms | section change |
| `motion/page` | 700 ms | route transition |
| `motion/cinematic` | 1000–1400 ms | title sequence |

---

## 14.2 Easing tokens

### Snappy
`cubic-bezier(0.2, 0.9, 0.2, 1)`

### Overshoot
`cubic-bezier(0.18, 1.25, 0.35, 1)`

### Hard exit
`cubic-bezier(0.7, 0, 1, 0.4)`

### Settle
`cubic-bezier(0.22, 1, 0.36, 1)`

### Linear
Only for continuous background loops.

---

## 14.3 Motion behavior

### Hover
- translate: 2–6 px
- scale: 1.00–1.04
- rotation: 0–1.5°
- duration: 140 ms
- selected item may use a hard shadow offset

### Press
- scale: 0.96–0.99
- translate toward shadow direction
- duration: 80 ms

### Menu selection
1. current label shifts;
2. impact shape enters;
3. non-selected items move away;
4. title overshoots;
5. content settles.

### Section transition
1. selection confirmation;
2. directional wipe or shape collision;
3. old section exits;
4. new section enters from a meaningful direction;
5. supporting elements stagger;
6. motion settles.

### Page return
Reverse the original spatial direction where possible.

---

## 14.4 Motion rules

- Never use fade-only transitions as the default.
- Motion must communicate direction.
- Avoid animating every text block independently.
- Use a maximum of three simultaneous motion layers.
- Do not loop major animations continuously.
- Background loops must be subtle.
- Screen shake: maximum 2–4 px and 120 ms.
- Large rotation: reserved for title sequences.
- Do not animate body text while the user is reading.

---

## 14.5 Reduced motion

When `prefers-reduced-motion` is enabled:

- remove screen shake
- remove large scale changes
- remove parallax
- replace wipes with instant cuts or 120 ms opacity transition
- preserve state feedback
- preserve focus visibility
- keep all information available

---

# 15. SOUND SYSTEM — OPTIONAL

Sound may reinforce game-like behavior, but must be optional.

Possible sounds:

- menu move
- selection confirm
- section open
- section close
- save-point confirm

Rules:

- muted by default
- visible sound toggle
- no autoplay music
- no long sound effects
- volume must be low
- never block interaction
- respect reduced motion and accessibility preferences

---

# 16. NAVIGATION MODEL

Primary navigation labels:

| World label | Clear subtitle |
|---|---|
| `STATUS` | About Me |
| `QUESTS` | Selected Projects |
| `JOURNEY` | Experience |
| `SKILL MAP` | Tools & Capabilities |
| `ARCHIVE` | Experiments & Notes |
| `SAVE POINT` | Contact |

Recommended default order:

1. Status
2. Quests
3. Journey
4. Skill Map
5. Archive
6. Save Point

Always show a clear secondary label at least once.

---

# 17. INFORMATION ARCHITECTURE

## 17.1 Title Screen

Required content:

- name
- role
- short descriptor
- enter/start control
- sound state
- portfolio year/version

Optional:

- image
- animated title card
- current local time
- currently building
- small credits

---

## 17.2 Status / About

Required:

- short personal introduction
- current role or focus
- location
- working style
- key values
- current quest
- portrait

Optional:

- interests
- personal trivia
- tools currently learning
- “not a corporate bio” statement

---

## 17.3 Quests / Projects

Required per project:

- project title
- short summary
- status
- year
- role
- team or solo
- problem
- process
- outcome
- tools
- contribution
- visuals
- link when available

Project categories:

- Main Quest
- Side Quest
- Experiment
- Archived Mission

Do not fake metrics.

---

## 17.4 Journey / Experience

Required:

- date or period
- organization/project
- role
- contribution
- what changed or was learned

Optional:

- horizontal timeline
- chapter system
- milestones
- location

---

## 17.5 Skill Map

Organize by capability, not only by software.

Suggested branches:

### Design
- Product thinking
- UX research
- Interface design
- Design systems
- Prototyping

### Frontend
- HTML/CSS
- JavaScript/TypeScript
- React/Next.js
- Flutter
- Motion

### Backend
- FastAPI
- Django
- APIs
- PostgreSQL
- Supabase

### Workflow
- Git
- Docker
- Figma
- Documentation
- AI-assisted development

Node detail should show:

- skill name
- confidence descriptor
- evidence
- related projects
- current learning status

Avoid fake percentage scores.

Use labels such as:

- Core
- Strong
- Working knowledge
- Exploring
- In progress

---

## 17.6 Archive

Possible content:

- visual experiments
- unfinished concepts
- posters
- UI studies
- notes
- hackathon artifacts
- motion tests
- discarded ideas

This section may be more chaotic than project case studies.

---

## 17.7 Save Point / Contact

Required:

- email
- GitHub
- LinkedIn
- resume
- location/time zone when relevant

Optional:

- copy-email button
- availability status
- short personal invitation

Do not require a long contact form.

---

# 18. COMPONENT LIBRARY

## 18.1 Menu Item

### Anatomy
- leading marker
- primary label
- secondary label
- optional index
- optional status
- selection shape

### Variants
- default
- hover
- focused
- selected
- pressed
- disabled

### Selected behavior
- larger type
- stronger contrast
- offset shadow
- accent shape
- optional small rotation
- visible marker

---

## 18.2 Impact Button

### Variants
- primary
- secondary
- destructive
- icon-only

### Anatomy
- label
- optional icon
- hard border
- offset shadow
- impact background

### States
- default
- hover
- pressed
- focus
- disabled
- loading

Default radius: 0–4 px.

---

## 18.3 Section Title

### Anatomy
- overline
- large title
- optional chapter number
- subtitle
- decorative shape
- optional texture

### Variants
- impact
- editorial
- compact
- vertical
- outlined

---

## 18.4 Project List Item

### Anatomy
- index
- project name
- category
- year
- status
- thumbnail
- short description
- arrow or select marker

### Variants
- compact row
- poster
- split
- stacked
- featured

---

## 18.5 Project Detail Header

### Anatomy
- project title
- descriptor
- role
- date
- status
- hero visual
- primary link
- return control

---

## 18.6 Metadata Tag

Use for:

- year
- role
- technology
- project status
- location

Rules:

- uppercase
- compact
- 12–14 px
- 1–2 px border
- radius 0–999 px depending context
- avoid filling the entire page with tags

---

## 18.7 Skill Node

### Shape
- hexagon or sharp polygon

### Anatomy
- icon
- skill name
- state ring
- branch color
- status indicator

### States
- core
- active
- exploring
- locked
- hover
- selected
- focused

### Node state styling

**Core**
- paper fill
- ink text
- yellow or red border

**Active**
- dark fill
- bright border
- visible connector

**Exploring**
- muted fill
- dashed or pulsing edge

**Locked**
- low contrast
- no pulsing animation
- still readable

---

## 18.8 Skill Connector

- straight, angled, or hex-grid line
- 2–3 px
- active line stronger than inactive line
- directional animation only during selection
- avoid constant glowing movement

---

## 18.9 Skill Detail Panel

Required:

- skill name
- category
- status
- evidence
- related projects
- short description
- tools or subskills

Optional:

- timeline
- current learning
- related node path

---

## 18.10 Tooltip

- high contrast
- concise
- 12–14 px
- max width 280 px
- no delay longer than 300 ms
- keyboard accessible

---

## 18.11 Image Frame

Variants:

- hard border
- torn paper
- offset shadow
- photocopy
- duotone
- diagonal crop

---

## 18.12 Status Stamp

Examples:

- ACTIVE
- COMPLETED
- IN PROGRESS
- ARCHIVED
- EXPERIMENTAL

Style:

- uppercase
- heavy border
- optional rotation ±3°
- stamp texture
- never use texture so strong that the word becomes unclear

---

## 18.13 Dialog / Overlay

Use for:

- project quick preview
- skill detail
- sound preference
- resume confirmation

Rules:

- modal must have close control
- escape key closes
- focus trap
- visible backdrop
- no glassmorphism
- strong rectangular surface

---

## 18.14 Back / Close Control

- always visible on deep pages
- keyboard accessible
- high-contrast focus
- may use `ESC` as secondary hint
- do not rely only on gesture

---

# 19. SKILL TREE SYSTEM

## 19.1 Structural model

Use one central node:

> `CREATIVE BUILDER`

Four primary branches:

1. Design
2. Frontend
3. Backend
4. Workflow

Possible secondary branch:

5. Experiments

---

## 19.2 Skill tree scale

Recommended:

- 1 core node
- 4–5 branch nodes
- 16–24 skill nodes
- maximum 30 visible nodes on desktop
- fewer nodes on mobile

Do not create a huge tree merely to appear impressive.

---

## 19.3 Layout behavior

Desktop:

- zoom: optional
- pan: optional
- hover or click for detail
- selected path highlighted
- legend visible

Mobile:

- convert to vertical branch list, carousel, or simplified map
- do not force a desktop pan-and-zoom canvas into a small screen
- preserve all skill information

---

## 19.4 Skill tree interaction

On node hover:

- border increases
- node moves 2–4 px
- related connectors brighten
- tooltip appears

On select:

- node becomes primary
- connected path animates once
- detail panel enters
- background may shift slightly
- unrelated nodes reduce contrast, but remain visible

---

# 20. SECTION-SPECIFIC ART DIRECTION

## 20.1 Title Screen

Visual character:

- cinematic
- title-card inspired
- loud
- minimal information
- strong typography

Recommended composition:

- full-bleed portrait or project collage
- oversized name
- starburst or hard shape
- small credits
- `PRESS START`

---

## 20.2 Main Menu

Visual character:

- cleanest screen
- strong selection
- readable hierarchy
- visible current state

Avoid putting too much content here.

---

## 20.3 Status

Visual character:

- character sheet
- portrait-forward
- editorial labels
- personal copy

Possible modules:

- current role
- current quest
- location
- tools
- selected facts

Avoid game-like numeric stats such as “Creativity 95%.”

---

## 20.4 Quests

Visual character:

- mission board
- project poster wall
- chapter list
- strong thumbnail crops

Each project must feel distinct without breaking the system.

---

## 20.5 Journey

Visual character:

- timeline
- road map
- chapter transitions
- date stamps
- archival documents

---

## 20.6 Skill Map

Visual character:

- tactical
- diagrammatic
- dark
- sharp
- controlled

This section may use a more technical palette.

---

## 20.7 Archive

Visual character:

- most experimental
- collage
- scrapbook
- zine
- noisy
- personal

Still provide filters or categories.

---

## 20.8 Save Point

Visual character:

- calm ending
- final confirmation
- strong contact information
- less motion
- inviting tone

---

# 21. CONTENT STYLE

Voice:

- direct
- personal
- honest
- slightly playful
- specific
- never corporate
- never motivational filler

Use first person.

Good:

> I designed the initial interface system, then rebuilt the frontend after discovering that the first implementation did not follow the design rules.

Bad:

> Leveraged cutting-edge design methodologies to create seamless user-centric experiences.

---

## 21.1 Project-writing formula

### One-line summary
What the project is.

### Context
Why it exists.

### My role
What you were responsible for.

### Problem
What needed to be solved.

### Constraints
Time, technology, team, knowledge, or scope limitations.

### Decisions
What you chose and why.

### Process
How you worked.

### Outcome
What was delivered, learned, or changed.

### Reflection
What you would improve.

This structure should survive any visual treatment.

---

# 22. ACCESSIBILITY RULES

Mandatory:

- minimum text contrast: WCAG AA
- body text minimum: 16 px
- visible focus ring
- keyboard navigation
- semantic headings
- alt text for meaningful images
- decorative images ignored by assistive technology
- reduced-motion mode
- no autoplay audio
- no flashing above safe thresholds
- minimum touch target: 44 × 44 px
- no critical information available only on hover
- project content accessible without animation

---

# 23. RESPONSIVE BEHAVIOR

Mobile is a separate composition, not a reduced desktop.

## 23.1 Mobile rules

- title size may remain bold but must wrap intentionally
- horizontal menus become vertical or bottom navigation
- oversized decorative objects may crop off-screen
- project content becomes single-column
- skill map becomes simplified
- detail panels become sheets or full-screen views
- motion distance reduced by 30–50%
- avoid forced landscape
- keep contact links immediately visible

---

## 23.2 Breakpoints

| Token | Width |
|---|---:|
| `bp/sm` | 640 px |
| `bp/md` | 768 px |
| `bp/lg` | 1024 px |
| `bp/xl` | 1280 px |
| `bp/2xl` | 1536 px |

Design references:

- Mobile: 390 × 844
- Tablet: 834 × 1194
- Desktop: 1440 × 1024
- Wide: 1920 × 1080

---

# 24. ANTI-AI-SLOP RULES

## 24.1 Banned defaults

Do not introduce:

- purple-blue gradients
- glassmorphism
- glowing orb backgrounds
- generic bento grids
- centered SaaS hero layouts
- excessive rounded cards
- floating 3D icons
- generic “creative developer” copy
- random Lucide icons in every heading
- all-sections-as-cards
- excessive blur
- meaningless particle backgrounds
- feature grids
- testimonial sections
- pricing cards
- generic animated counters
- fake skill percentages
- stock laptop mockups everywhere
- empty decorative dashboards

---

## 24.2 Required qualities

Every screen must contain:

- one clear visual hierarchy
- one dominant focal point
- one readable content path
- one purposeful interaction
- consistent visual DNA
- visible state feedback
- no unexplained filler
- real personal content

---

# 25. FIGMA FILE STRUCTURE

Create one Figma file:

> `Portfolio — Design System & Product`

Pages:

1. `00 — Cover`
2. `01 — Manifesto`
3. `02 — Art Direction`
4. `03 — Foundations`
5. `04 — Components`
6. `05 — Patterns`
7. `06 — Desktop Screens`
8. `07 — Mobile Screens`
9. `08 — Motion Storyboards`
10. `09 — Prototype`
11. `10 — Archive`

---

## 25.1 Foundations frames

Inside `03 — Foundations`:

- Color primitives
- Semantic colors
- Typography
- Spacing
- Grid
- Borders
- Shadows
- Texture
- Iconography
- Motion tokens
- Accessibility

---

## 25.2 Component naming

Use:

`Category / Component / Variant / State`

Examples:

- `Navigation / Menu Item / Default`
- `Navigation / Menu Item / Selected`
- `Action / Impact Button / Primary / Hover`
- `Project / List Item / Poster`
- `Skill / Node / Core / Selected`
- `Skill / Detail Panel / Desktop`
- `Feedback / Tooltip / Dark`
- `Utility / Back Button / Default`

---

## 25.3 Component properties

Use Figma component properties for:

- label
- subtitle
- icon visibility
- index visibility
- status visibility
- selected state
- disabled state
- theme
- size
- direction
- image visibility

Avoid creating dozens of disconnected variants where properties can handle them.

---

## 25.4 Auto Layout rules

- Use Auto Layout for information structure.
- Decorative layers may be absolutely positioned.
- Never flatten editable text into images.
- Keep spacing tokenized.
- Use min/max widths where possible.
- Keep components responsive before screen composition.

---

# 26. SCREEN CHECKLIST

Before approving each screen, verify:

## Identity
- Does it feel personal?
- Does it avoid template language?
- Is there a strong point of view?

## Clarity
- Can the user identify the section?
- Can they find the primary action?
- Is the information readable?

## System
- Are colors token-based?
- Are type styles reused?
- Are borders and shadows consistent?
- Does the texture belong to the same world?

## Motion
- Does the motion communicate direction?
- Is it too long?
- Does it settle?
- Is reduced motion supported?

## Accessibility
- Is contrast sufficient?
- Is focus visible?
- Is keyboard use possible?
- Is the mobile layout usable?

## Anti-slop
- Is there any generic SaaS pattern?
- Is there any decorative element without purpose?
- Is the copy specific and honest?

---

# 27. FIRST DESIGN MILESTONE

Do not design all pages immediately.

Complete these first:

## Screen 1 — Title Screen
Required:
- name
- role
- title graphic
- press start
- sound state
- version label

## Screen 2 — Main Menu
Required:
- six navigation items
- selected state
- current section indicator
- back/close behavior
- secondary clear labels

## Screen 3 — Project Index
Required:
- at least three projects
- status
- year
- role
- project preview
- selected project state

## Screen 4 — Project Detail
Required:
- title
- summary
- role
- problem
- process
- outcome
- visuals
- links
- return action

## Screen 5 — Skill Map
Required:
- central node
- four branches
- at least twelve nodes
- hover state
- selected state
- detail panel

Only after these five screens feel cohesive should the remaining sections be designed.

---

# 28. IMPLEMENTATION HANDOFF RULES

When using AI or a developer:

- provide one screen at a time
- provide exact Figma frame
- provide tokens
- provide selected component states
- provide motion storyboard
- forbid unrelated changes
- forbid new copy
- forbid new colors
- forbid new components unless approved
- require implementation to stop after the requested scope

Suggested instruction:

> Implement only the supplied screen and its documented states. Use the existing tokens and components. Do not redesign, add sections, create copy, introduce gradients, glassmorphism, rounded cards, or generic portfolio patterns. Do not modify unrelated files. Stop after this screen is complete.

---

# 29. FINAL DEFINITION OF DONE

The design system is ready for implementation when:

- all primitive and semantic tokens exist
- typography styles are finalized
- color contrast has been checked
- core components have all states
- title screen is approved
- main menu is approved
- project list is approved
- project detail is approved
- skill map is approved
- desktop and mobile layouts exist
- motion storyboard exists
- reduced-motion behavior is documented
- real portfolio content has replaced placeholders
- no screen relies on generic AI copy
- all screens visibly belong to the same world

---

# 30. ONE-SENTENCE CREATIVE RULE

> Make it loud, rough, game-like, nostalgic, and unmistakably personal—but never let the audience lose the information.
