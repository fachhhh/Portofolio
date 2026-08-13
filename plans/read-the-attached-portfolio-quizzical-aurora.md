# Implementation Plan — Portfolio (5 Screens)
## JRPG Menu × 90s Editorial × Neo-Brutalist

---

## Context

This plan structures the implementation of five portfolio screens from a bespoke design system.
The system forbids generic portfolio patterns in favor of JRPG menu logic, 90s editorial graphics,
and neo-brutalist structure. The website is itself the demonstration of skill.

The five screens in order: Title Screen → Main Menu → Project Index → Project Detail → Skill Map.

---

## Design Token Reference

### Color Primitives (CSS custom properties in `src/index.css`)

```css
/* Ink */
--ink-950: #0A090B;
--ink-900: #151216;
--ink-800: #242025;
--ink-700: #373038;

/* Paper */
--paper-50:  #FFF8E8;
--paper-100: #F6EBCF;
--paper-200: #E7D9B8;
--paper-300: #CBBE9E;

/* Signal Red */
--red-500: #EF2B1F;
--red-600: #C91B15;
--red-300: #FF6B5E;

/* Signal Yellow */
--yellow-400: #FFC928;
--yellow-500: #EFAF00;
--yellow-200: #FFE68A;

/* Electric Blue */
--blue-500: #1677FF;
--blue-600: #0759C7;
--blue-300: #63A8FF;

/* Acid Green */
--green-400: #A7E22E;
--green-500: #7FB414;

/* Hot Pink (use sparingly) */
--pink-500: #F43DB6;
--pink-600: #C51C8B;
```

### Semantic Tokens

```css
--bg-base:           var(--ink-950);
--bg-surface:        var(--paper-50);
--bg-surface-dark:   var(--ink-900);
--bg-muted:          var(--paper-100);
--text-primary-dark: var(--paper-50);
--text-secondary-dark: var(--paper-300);
--text-primary-light: var(--ink-950);
--text-secondary-light: var(--ink-700);
--border-strong:     var(--ink-950);
--border-light:      var(--paper-50);
--accent-primary:    var(--red-500);
--accent-secondary:  var(--yellow-400);
--accent-tertiary:   var(--blue-500);
--status-success:    var(--green-400);
--focus-ring:        var(--blue-300);
--selection-bg:      var(--yellow-400);
--selection-text:    var(--ink-950);
```

### Spacing (4 px base)

Tailwind v4 spacing scale maps directly; alias via CSS vars if needed:
`space/1=4px space/2=8px space/3=12px space/4=16px space/5=20px space/6=24px
space/8=32px space/10=40px space/12=48px space/16=64px space/20=80px space/24=96px
space/32=128px space/40=160px`

### Typography (Google Fonts via `@import` at top of `src/index.css`)

```
Archivo Black   — display role (900 weight, uppercase capable)
Space Grotesk   — UI role (700 weight, compact, tracking +2–8%)
IBM Plex Sans   — body role (450 weight, max-width 65–72ch)
IBM Plex Mono   — mono role (technical metadata, dates, version)
```

Type scale (desktop → mobile):

| Style         | Desktop | Mobile | Weight | Tracking |
|---------------|--------:|-------:|-------:|---------:|
| display/mega  | 120px   | 64px   | 900    | -4%      |
| display/xl    | 88px    | 52px   | 900    | -3%      |
| display/lg    | 64px    | 44px   | 900    | -2%      |
| display/md    | 48px    | 36px   | 800    | -1%      |
| heading/xl    | 40px    | 32px   | 800    | -1%      |
| heading/lg    | 32px    | 28px   | 750    | -0.5%    |
| heading/md    | 24px    | 22px   | 700    | 0        |
| body/lg       | 20px    | 18px   | 450    | 0        |
| body/md       | 16px    | 16px   | 450    | 0        |
| ui/lg         | 22px    | 18px   | 700    | +2%      |
| ui/md         | 16px    | 15px   | 700    | +4%      |
| ui/sm         | 13px    | 13px   | 700    | +8%      |
| mono          | 12px    | 12px   | 500    | +3%      |

### Shape Language

- **Default radius:** 0–4px only. No rounded-xl, rounded-2xl.
- Permitted shapes: hard rectangle, skewed rectangle, starburst, diagonal ribbon,
  torn-paper strip, capsule (status labels only), rough circle/stamp, hexagon (skill nodes),
  offset outline frame.

### Borders

| Token          | Width |
|----------------|------:|
| border/thin    | 1px   |
| border/default | 2px   |
| border/strong  | 4px   |
| border/impact  | 6px   |

Dark surface → 2px paper border. Light surface → 2–4px ink border.

### Shadows (hard offset, zero blur)

```css
--shadow-xs: 2px 2px 0;
--shadow-sm: 4px 4px 0;
--shadow-md: 8px 8px 0;
--shadow-lg: 14px 14px 0;
--shadow-neg: -6px 6px 0;
```

Shadow colors: ink, red, yellow, blue. Never soft ambient blurs on primary components.

### Texture Rules

- Grain: fine monochrome noise, opacity 3–8%, multiply/overlay blend, global or images
- Paper: subtle fibers, opacity 6–15%, on paper surfaces only
- Halftone: large shapes/image shadows, never behind body text
- Misregistration: red/blue channel offset 1–4px, on selected state or transition frame
- Max two texture types per component
- Texture must not lower text contrast
- Body reading surfaces stay relatively clean

### Motion Tokens

```css
--motion-instant:   80ms;
--motion-quick:     140ms;
--motion-standard:  240ms;
--motion-section:   480ms;
--motion-page:      700ms;
--motion-cinematic: 1000ms–1400ms;

--ease-snappy:    cubic-bezier(0.2,  0.9,  0.2, 1);
--ease-overshoot: cubic-bezier(0.18, 1.25, 0.35, 1);
--ease-hard-exit: cubic-bezier(0.7,  0,    1,   0.4);
--ease-settle:    cubic-bezier(0.22, 1,    0.36, 1);
```

### Grid

- Desktop (1440): 12 col, 24px gutter, 48px margin, max-width 1344px
- Tablet (768–1024): 8 col, 20px gutter, 24px margin
- Mobile (390): 4 col, 12px gutter, 16px margin

---

## File Structure

```
src/
  index.css              ← all tokens declared here; @import fonts first
  App.tsx                ← router / screen switcher
  screens/
    TitleScreen.tsx
    MainMenu.tsx
    ProjectIndex.tsx
    ProjectDetail.tsx
    SkillMap.tsx
  components/
    MenuItem.tsx          ← all six nav variants + states
    ImpactButton.tsx
    SectionTitle.tsx
    ProjectListItem.tsx
    SkillNode.tsx         ← hexagon shape, all states
    SkillConnector.tsx
    SkillDetailPanel.tsx
    MetadataTag.tsx
    StatusStamp.tsx
    ImageFrame.tsx
    Tooltip.tsx
  lib/
    tokens.ts             ← typed re-exports of CSS var names
    motion.ts             ← animation variants (Framer Motion or CSS)
    reducedMotion.ts      ← prefers-reduced-motion hook
```

---

## Screen 1 — Title Screen

**Art direction:** cinematic title-card, loud, minimal information, strong typography.

**Required content:**
- Name (display/mega, Archivo Black, paper/50 on ink/950)
- Role (ui/lg, Space Grotesk, uppercase, yellow/400 or paper/300)
- Short descriptor (body/md, IBM Plex Sans)
- `PRESS START` / enter control (ImpactButton primary)
- Sound state toggle (utility icon, visible)
- Version label (mono, bottom corner, paper/300)

**Composition:**
- Full-bleed ink/950 background with grain texture (3–8% opacity)
- Oversized name potentially overflowing or rotated ±2–4°
- Hard starburst or offset outline shape behind/around name
- Name uses hard offset shadow (shadow/lg) in red or yellow
- Credits and version in mono at lower-left or lower-right
- Optional: `CURRENTLY BUILDING` label in mono

**Motion choreography (cinematic, 1000–1400ms):**
1. Grain texture fades in first (linear, 300ms)
2. Starburst/shape enters from off-screen or scales up (overshoot easing, 480ms)
3. Name slams in with overshoot — overshoots position, settles (700ms)
4. Role label staggers in below (snappy, 240ms delay)
5. PRESS START pulses or blinks after settle (subtle, loop at 1s interval)

**Reduced motion:** All enters become instant cuts or 120ms opacity transitions. Blink stops.

**Accessibility:**
- `<h1>` for name, `<p>` for role
- PRESS START is a `<button>` with explicit label
- Sound toggle has visible label and aria-pressed
- No flashing above 3Hz threshold

---

## Screen 2 — Main Menu

**Art direction:** cleanest screen, strong selection, readable hierarchy, visible state.

**Required content:**
- Six navigation items with world labels + secondary clear subtitles:
  - STATUS / About Me
  - QUESTS / Selected Projects
  - JOURNEY / Experience
  - SKILL MAP / Tools & Capabilities
  - ARCHIVE / Experiments & Notes
  - SAVE POINT / Contact
- Selected state fully visible
- Current section indicator
- Back/close behavior

**MenuItem component states:**
- `default`: paper/300 label, ink/950 background, 2px paper border
- `hover`: translate-x 4px (snappy 140ms), shadow/sm in yellow, marker brightens
- `focused`: visible focus ring (blue/300, 2px offset), same layout as hover
- `selected`: yellow/400 label (larger, ui/lg), accent shape enters left of label,
  offset shadow/md in red, optional 1–2° rotation, visible leading marker (▶ or ◆)
- `pressed`: scale 0.97, translate toward shadow (80ms)
- `disabled`: ink/700 text, no border glow, no animation

**Layout:**
- Vertical list, left-aligned, asymmetric margin (not centered)
- Optional decorative shape or texture panel on right side
- Secondary labels visible at all times (not only on hover)
- Chapter number or index in mono alongside each item

**Menu selection motion choreography:**
1. Current label shifts (snappy, 140ms)
2. Impact accent shape enters from left (overshoot, 240ms)
3. Non-selected items compress or move slightly away (settle, 480ms)
4. Title/indicator overshoots (overshoot easing)
5. Content settles (settle, 240ms)

**Section transition (on confirm):**
1. Selection confirmation (80ms press scale)
2. Directional wipe: selected item expands to cover screen (480ms, hard-exit easing)
3. Old menu exits in wipe direction
4. New section enters from matching direction
5. Supporting elements stagger in (120ms each)
6. Motion settles

**Accessibility:**
- `<nav>` with `aria-label="Main navigation"`
- Each item is `<a>` or `<button>` with role="menuitem" if inside menu widget
- Active item has `aria-current="page"`
- Full keyboard navigation (arrow keys, enter, escape)

---

## Screen 3 — Project Index

**Art direction:** mission board, project poster wall, chapter list, strong thumbnail crops.

**Required content per project:**
- Index number (mono)
- Project name (heading/xl, Archivo Black)
- Category (Main Quest / Side Quest / Experiment / Archived Mission)
- Year (mono)
- Role label (MetadataTag)
- Status stamp (ACTIVE / COMPLETED / IN PROGRESS / ARCHIVED / EXPERIMENTAL)
- Thumbnail (hard crop, 4:3 or 3:2, grain overlay, crushed contrast)
- Short description (body/sm, max 65ch)
- Arrow or select marker

**ProjectListItem variants to implement:**
- `compact row` (default list view)
- `featured` (first/highlighted project, larger composition)
- `selected` state with yellow/400 highlight, shadow/md, possible misregistration effect

**Layout:**
- Avoid repeating the same card grid
- At minimum: one featured row + compact rows below, or an editorial split layout
- Thumbnails use ImageFrame (hard border or torn paper variant)
- Each project must feel visually distinct within the system

**StatusStamp:** uppercase, heavy border, optional ±3° rotation, stamp texture,
word must remain legible.

**Motion:**
- List items stagger in on page enter (60ms each, snappy easing, translate-y 8px → 0)
- On hover: item translates 4px, shadow/sm in yellow appears (140ms snappy)
- On selection: item expands or transitions → Project Detail (section transition choreography)

**Accessibility:**
- Each project is a `<li>` inside `<ul>` with `<a>` or `<button>`
- Status stamps have visible text (not color alone)
- Thumbnail has alt text describing the project context

---

## Screen 4 — Project Detail

**Art direction:** case-study document, editorial, personal copy, process-forward.

**Required content:**
- Return control (always visible, keyboard accessible, ESC hint)
- Project title (display/lg or display/xl, Archivo Black)
- Descriptor / one-line summary (ui/lg, Space Grotesk)
- Role, date, status (MetadataTag row)
- Hero visual (ImageFrame — hard border or diagonal crop)
- Problem (heading/md label + body/md text)
- Process (heading/md label + body/md text)
- Outcome (heading/md label + body/md text)
- Tools / subskills (MetadataTag list)
- Primary link (ImpactButton secondary variant)

**Writing format (from §21.1):**
One-line summary → Context → My role → Problem → Constraints → Decisions → Process →
Outcome → Reflection.

**Image treatment:**
- Primary hero: hard crop, grain overlay, crushed contrast, optional duotone
- Process images: editorial ratio, rough crop, optional misregistration shadow
- No laptop mockup renders, no floating browser frames, no stock 3D blobs

**Layout:**
- Two-column on desktop (content 7 cols, metadata/visuals 5 cols) or
  single-column editorial stack — pick one and hold it
- Body text max-width 65–72ch
- No centered long-form text
- Section headings in heading/md, uppercase, left-aligned

**Motion (entering from Project Index):**
1. Return control appears first (snappy 140ms)
2. Title slams in from index direction (overshoot 480ms)
3. Metadata row staggers below (standard 240ms)
4. Hero image enters (section 480ms, settle easing)
5. Body sections reveal sequentially as user scrolls (no auto-play animation of body text)

**Return transition:**
- Reverse spatial direction: content collapses, Project Index restores

**Accessibility:**
- `<article>` wrapper, semantic `<h1>` for title, `<h2>` for sections
- Return control: `<button>` or `<a>` with aria-label="Back to projects", ESC also triggers it
- All images have descriptive alt text
- External links open with explicit affordance (icon + aria-label)

---

## Screen 5 — Skill Map

**Art direction:** tactical, diagrammatic, dark, sharp, controlled. More technical palette.

**Required content:**
- Central node: `CREATIVE BUILDER` (core state)
- Four primary branches: Design, Frontend, Backend, Workflow
- Minimum 12 skill nodes total
- Node hover state
- Node selected state
- Skill detail panel (on select)
- Legend

**Structural model:**
```
                    CREATIVE BUILDER
                   /   |       |   \
              Design  Frontend  Backend  Workflow
               / \     / \      / \       / \
           nodes  ...
```

**SkillNode (hexagon polygon) states:**

| State     | Fill         | Border                  | Animation          |
|-----------|--------------|-------------------------|--------------------|
| core      | paper/50     | yellow/400 or red/500 4px | none               |
| active    | ink/900      | green/400 bright, 4px   | none continuous    |
| exploring | ink/800      | dashed blue/300, 2px    | edge pulse on hover only |
| locked    | ink/700      | ink/700, 2px            | none               |
| hover     | +2px border  | any → brighter          | translate 2–4px    |
| selected  | accent-primary bg | yellow/400 border  | connected path animates once |
| focused   | focus ring blue/300 2px offset | —        | —                  |

**SkillConnector:**
- 2–3px straight or angled line
- Active path stronger than inactive
- Directional animation only during selection (not continuous glowing)

**Node hover interaction:**
- Border increases by 2px (instant 80ms)
- Node translates 2–4px (snappy 140ms)
- Related connectors brighten (standard 240ms)
- Tooltip appears (≤300ms delay, 280px max-width, high contrast)

**Node select interaction:**
1. Node becomes primary (scale overshoot 1.0→1.04→1.02, 240ms)
2. Connected path animates once (directional draw, 480ms, settle)
3. Detail panel enters from right/bottom (section 480ms)
4. Unrelated nodes reduce to ~40% contrast, remain visible and focusable
5. Background may shift slightly (not full color change)

**SkillDetailPanel required fields:**
- Skill name (heading/md)
- Category (MetadataTag)
- Status (Core / Strong / Working knowledge / Exploring / In progress) — no percentages
- Evidence (body/sm, 1–2 lines)
- Related projects (MetadataTag links)
- Short description (body/sm)
- Tools or subskills (mono list)

**Mobile behavior:**
- Convert to vertical branch list or simplified map (not a forced pan/zoom canvas)
- Preserve all skill information in accessible format
- Detail panel becomes bottom sheet or full-screen view

**Layout:**
- Desktop: centered canvas, legend at lower-left, pan/zoom optional
- Nodes use CSS clip-path hexagon or SVG polygon
- Background: ink/950 with grain (5% opacity)
- Branch colors may be distinct (Design=red, Frontend=blue, Backend=green, Workflow=yellow)

**Avoid:** fake percentage rings, glowing pulsing animations looping continuously,
pie charts, bar charts of "skill level," radar charts.

**Accessibility:**
- Each node is a focusable element (button or link)
- Skill map has `role="tree"` or equivalent ARIA structure
- Detail panel is reachable by keyboard
- Color is not the only differentiator (shape + label also distinguish branch)
- All nodes readable at locked state (low contrast but ≥WCAG AA against bg)

---

## Anti-AI-Slop Checklist (applied to every screen)

**Hard bans — none of these may appear anywhere:**
- Purple-blue gradients
- Glassmorphism / backdrop-blur as primary surface treatment
- Glowing orb backgrounds
- Generic bento grids
- Centered SaaS hero layout
- Excessive rounded cards (>4px radius on primary surfaces)
- Floating 3D icons or blob shapes
- Generic "creative developer" copy
- Random icons in every heading
- All-sections-as-cards layout
- Meaningful particle backgrounds
- Feature grids / pricing cards / testimonial sections
- Animated counters or fake skill percentages
- Stock laptop mockups
- Empty decorative dashboards

**Required on every screen:**
- One clear visual hierarchy
- One dominant focal point
- One readable content path
- One purposeful interaction
- Visible state feedback
- No unexplained filler
- Real placeholder copy that matches the personal voice (direct, first-person, honest)

---

## Accessibility — Global Rules

- Minimum contrast: WCAG AA on all text
- Body text minimum: 16px (enforced in token scale)
- Visible focus ring: `--focus-ring` blue/300, 2px, 2px offset
- Keyboard navigation: all interactive elements reachable via Tab/arrows
- Semantic headings: h1 per page, h2 for sections, h3 for subsections
- Alt text: all meaningful images; decorative images `aria-hidden="true"`
- `prefers-reduced-motion`: hook in `src/lib/reducedMotion.ts`; replace wipes with
  instant cuts or 120ms opacity; preserve state feedback; keep all info visible
- No autoplay audio; sound off by default; visible toggle
- No flashing above safe threshold (3Hz)
- Touch targets: minimum 44×44px
- No critical information available only on hover (tooltip content duplicated in panel)

---

## Implementation Order

1. `src/index.css` — fonts (@import first), all CSS custom property tokens, global resets
2. `src/lib/tokens.ts` — typed token name constants
3. `src/lib/reducedMotion.ts` — `useReducedMotion()` hook
4. `src/lib/motion.ts` — shared animation variant objects
5. Shared components: MenuItem, ImpactButton, MetadataTag, StatusStamp, ImageFrame, Tooltip
6. Screen 1: TitleScreen
7. Screen 2: MainMenu
8. Screen 3: ProjectIndex + ProjectListItem
9. Screen 4: ProjectDetail
10. Screen 5: SkillMap + SkillNode + SkillConnector + SkillDetailPanel
11. `src/App.tsx` — screen router / transition orchestrator

---

## Verification

- Visual: preview in browser, confirm each screen against §26 Screen Checklist
- Typography: confirm Archivo Black, Space Grotesk, IBM Plex Sans, IBM Plex Mono all load
- Color: spot-check contrast with browser devtools accessibility panel on body text
- Motion: test with `prefers-reduced-motion: reduce` via devtools (Rendering tab)
- Keyboard: Tab through all five screens without mouse; confirm focus ring always visible
- Skill Map: confirm all nodes keyboard-reachable and detail panel accessible
- Anti-slop: run through §24.1 banned defaults list against every rendered screen
