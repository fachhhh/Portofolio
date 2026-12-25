import hadyanPortrait from '../assets/hadyan-portrait.png'
import betisGuidebookCover from '../assets/archive/betis-guidebook-cover.webp'
import betisGuidebookPage1 from '../assets/archive/betis-guidebook-page1.webp'
import betisBanner from '../assets/archive/betis-banner.webp'
import compfestGamezone from '../assets/archive/compfest-gamezone.webp'
import compfestEntrance from '../assets/archive/compfest-entrance.webp'
import compfestLogo from '../assets/archive/compfest-logo.webp'
import bemBooleanCover from '../assets/archive/bem-boolean-cover.webp'
import bemBooleanSpread from '../assets/archive/bem-boolean-spread.webp'
import ohFasilkomFrame3 from '../assets/archive/oh-fasilkom-frame3.webp'
import type { ArchiveCategory, ArchiveRecord } from '../types/archive'

export const archiveCategories = ['all', 'design', 'data', 'code', 'document', 'misc'] as const
export type ArchiveFilter = (typeof archiveCategories)[number]

const plate = (id: string, label: string, caption: string) => ({
  id,
  kind: 'plate' as const,
  label,
  caption,
  alt: `${label} editorial archive plate`,
})

export const archiveRecords = [
  {
    id: 'betis-visual-system',
    accession: 'A-001',
    title: 'BETIS 2025 — VISUAL IDENTITY + GUIDEBOOK',
    period: 'OCT 2024 — APR 2026',
    category: 'design',
    format: 'BRANDING / PRINT + WEB ASSETS',
    shortDescription: 'Visual design system, staff guidebook, and event campaign art produced while leading a 9-member creative team for BETIS Fasilkom UI (270+ students, 40+ volunteer teachers).',
    tools: ['Figma', 'Affinity', 'Visual Direction'],
    relatedProject: 'Leading Visual Direction — BETIS Fasilkom UI',
    status: 'available',
    media: [
      { id: 'betis-cover', kind: 'image', label: 'BETIS 2025 GUIDEBOOK COVER', caption: 'Illustrated staff guidebook cover for BETIS Fasilkom UI 2025 ("#Unlock The Past, Lead The Future").', alt: 'BETIS Fasilkom UI 2025 Guide Book Staff cover artwork', src: betisGuidebookCover },
      { id: 'betis-banner', kind: 'image', label: 'WELCOMING STAFF BANNER', caption: 'Event backdrop and invitation visual system created for BETIS staff onboarding.', alt: 'BETIS Welcoming Staff illustrated banner', src: betisBanner },
      { id: 'betis-page1', kind: 'image', label: 'GUIDEBOOK INTERIOR PLATE', caption: 'Interior typographic layout and visual framing from the BETIS 2025 guidebook.', alt: 'BETIS 2025 Guidebook Page 1 layout', src: betisGuidebookPage1 },
    ],
  },
  {
    id: 'compfest-event-worlds',
    accession: 'A-002',
    title: 'COMPFEST 16 — SPATIAL SIGNAGE + DECOR',
    period: 'FEB 2024 — JAN 2025',
    category: 'design',
    format: 'EXPERIENTIAL / EVENT GRAPHICS',
    shortDescription: 'On-site and online event decoration, wayfinding signage, and sponsor booth visuals directed with a 10-person team for one of Indonesia\'s largest student-run IT events.',
    tools: ['Figma', 'Spatial Signage', 'Creative Direction'],
    relatedProject: 'Building Event Worlds — COMPFEST',
    status: 'available',
    media: [
      { id: 'compfest-gz', kind: 'image', label: 'GAMEZONE WAYFINDING', caption: 'On-site zone identification board designed for high-visibility crowd navigation at COMPFEST.', alt: 'COMPFEST Gamezone event signage artwork', src: compfestGamezone },
      { id: 'compfest-ent', kind: 'image', label: 'ENTRANCE SIGNAGE', caption: 'Coordinated entrance wayfinding plate maintaining color and typographic consistency across venues.', alt: 'COMPFEST Entrance event signage artwork', src: compfestEntrance },
      { id: 'compfest-logo', kind: 'image', label: 'GAMEZONE CARDBOARD DISPLAY', caption: 'Large-format modular cardboard display graphics prepared for physical venue fabrication.', alt: 'COMPFEST Gamezone logo cardboard display graphic', src: compfestLogo },
    ],
  },
  {
    id: 'bem-boolean-37',
    accession: 'A-003',
    title: 'BEM FASILKOM UI — BOOLEAN 37 MAGAZINE',
    period: 'JUN 2024 — MAR 2025',
    category: 'design',
    format: 'EDITORIAL / MAGAZINE',
    shortDescription: 'Retro-futuristic "#ITsDataPunkManifest" issue of Fasilkom UI\'s student magazine—serving as Co-Editor-in-Chief and Front Cover Designer during a 5-time Best Media Staff tenure.',
    tools: ['Editorial Layout', 'Cover Illustration', 'Creative Direction'],
    relatedProject: 'Media Operations — BEM Fasilkom UI',
    status: 'available',
    media: [
      { id: 'boolean-cover', kind: 'image', label: 'BOOLEAN 37 COVER', caption: 'Front cover art for Boolean 37 blending synth-grid geometry with neon editorial typography.', alt: 'Boolean 37 magazine front cover artwork', src: bemBooleanCover },
      { id: 'boolean-editor', kind: 'image', label: 'EDITOR\'S LETTER + CREDITS', caption: 'Opening editorial spread crediting Hadyan Fachri as Editor-in-Chief, Layout & Asset Creator, and Cover Designer.', alt: 'Boolean 37 Editor\'s Letter and production credits page', src: bemBooleanSpread },
    ],
  },
  {
    id: 'oh-fasilkom-24',
    accession: 'A-004',
    title: 'OPEN HOUSE FASILKOM UI 2024 CAMPAIGN',
    period: '2024',
    category: 'design',
    format: 'CAMPAIGN / VISUAL FRAME',
    shortDescription: 'Playful "#MoreThanIT" visual frame and campaign exploration celebrating student life at Fasilkom UI.',
    tools: ['Figma', 'Social Media Design'],
    status: 'available',
    media: [
      { id: 'oh-frame3', kind: 'image', label: 'COCKPIT CAMPAIGN FRAME', caption: 'Illustrated campaign twibbon frame featuring the Fasilkom UI landmark building.', alt: 'Open House Fasilkom UI 2024 #MoreThanIT campaign frame', src: ohFasilkomFrame3 },
    ],
  },
  {
    id: 'smart-server-room-monitor',
    accession: 'A-005',
    title: 'SMART SERVER ROOM MONITOR — 3-NODE ESP32',
    period: '2026',
    category: 'code',
    format: 'EMBEDDED / FREERTOS + MQTT',
    shortDescription: 'Three-node ESP32 server-room safety prototype using ESP-NOW, multi-core FreeRTOS task queues, PWM cooling actuators, pump water-level interlocks, and resilient MQTT telemetry.',
    tools: ['ESP32', 'FreeRTOS', 'ESP-NOW', 'MQTT', 'C++'],
    relatedProject: 'Embedded Systems (SINAM 2026/2027)',
    status: 'available',
    media: [
      plate('sinam-arch', '3-NODE ESP-NOW TOPOLOGY', 'Sensor Node 1 (DHT22/MQ-2/PIR) + Sensor Node 2 (HW-390/Water Level) streaming packets to Primary Control Node with local fail-safe actuation.'),
      plate('sinam-rtos', 'DUAL-CORE FREERTOS SCHEDULE', 'Priority-tiered task queues separating 20ms ADC sampling, 100ms FSM evaluation, hardware interlocks, LCD status, and non-blocking MQTT backoff.'),
    ],
  },
  {
    id: 'pokemon-tcg-ai',
    accession: 'A-006',
    title: 'POKÉMON TCG NEURAL NETWORK CLASSIFIER',
    period: '2026',
    category: 'data',
    format: 'END-TO-END ML NOTEBOOK (72 CELLS)',
    shortDescription: 'Reproducible end-to-end machine learning pipeline aggregating move-level CSV records into card-level datasets, running dimensionality reduction, class-weighted neural training, and error analysis.',
    tools: ['Python', 'PyTorch', 'Pandas', 'scikit-learn', 'Matplotlib'],
    status: 'available',
    media: [
      plate('pkmn-etl', 'MOVE-TO-CARD AGGREGATION', 'Audited raw move-level card tables, Japanese name lookups, HP vs printed damage EDA, and reproducible train/val/test splits.'),
      plate('pkmn-nn', 'CLASS-WEIGHTED NEURAL NET', 'Mini-batch DataLoader training, classification report, confusion matrix inspection, wrong-prediction audit, and single-card inference utility.'),
    ],
  },
  {
    id: 'gemastik-maritime-ai',
    accession: 'A-007',
    title: 'GEMASTIK ICT — MARITIME SAR SURVEILLANCE',
    period: '2026',
    category: 'data',
    format: 'APPLIED CV LITERATURE SYNTHESIS',
    shortDescription: 'Deep research synthesis of 20+ papers on detecting illegal fishing vessels in Indonesian waters using Synthetic Aperture Radar (SAR), AIS trajectory fusion, and lightweight oriented ship detectors.',
    tools: ['SAR Imagery', 'Multimodal Fusion', 'Deep Learning', 'Policy Research'],
    status: 'available',
    media: [
      plate('gemastik-sar', 'SAR + AIS MULTIMODAL FUSION', 'Reviewed MARIS-Net, SAR-NanoShipNet, MOSA ship-to-ship transfer detection, and LLM-assisted restoration for noisy coastal radar imagery.'),
      plate('gemastik-id', 'INDONESIAN MARITIME CONTEXT', 'Mapped KKP enforcement statistics (255 impounded vessels in 2025) and Sulawesi/Malacca boundary challenges into technical surveillance requirements.'),
    ],
  },
  {
    id: 'portfolio-interface-system',
    accession: 'A-008',
    title: 'PORTFOLIO JRPG INTERFACE SYSTEM',
    period: '2026',
    category: 'code',
    format: 'IMPLEMENTATION RECORD',
    shortDescription: 'The neo-brutalist JRPG screen engine powering this site: custom multi-stage transitions, Web Audio + sample SFX synth, hash navigation, and full keyboard accessibility.',
    tools: ['TypeScript', 'React 19', 'Vite 8', 'Tailwind v4', 'Web Audio API'],
    relatedProject: 'Personal Portfolio Website',
    status: 'available',
    media: [
      plate('portfolio-system-structure', 'SCENE STATE MACHINE', 'Dedicated transitions per destination—Red Panel Collision, 4-Way Shards, Quest Package Install, City Boot, Matrix Assemble, and Envelope Seal.'),
      plate('portfolio-system-input', 'ACCESSIBILITY + AUDIO CONTRACT', 'Full arrow/Escape/Tab navigation, focus restoration, reduced-motion parity, and opt-in Persona-inspired tactile sound cues.'),
    ],
  },
  {
    id: 'journey-v2-city-system',
    accession: 'A-009',
    title: 'JOURNEY V2 — 3D FICTIONAL CITY MAP',
    period: '2026',
    category: 'code',
    format: 'WEBGL / INTERACTION STUDY',
    shortDescription: 'Interactive 3D stylized city built with React Three Fiber & Three.js mapping chronology across five districts, deterministic road networks, instanced architecture, and full static fallback parity.',
    tools: ['TypeScript', 'React Three Fiber', 'Three.js', 'Drei'],
    relatedProject: '03 JOURNEY Destination',
    status: 'available',
    media: [
      plate('journey-city-map', 'FIVE-DISTRICT CITY BOARD', 'Campus Quarter, Creative Block, Data Lab, Systems Yard, and Unmapped Edge with smooth bounded camera focus transitions.'),
      plate('journey-city-parity', 'WEBGL + FALLBACK PARITY', 'Deterministic fallback map guarantees identical filtering, station previews, and modal galleries even without WebGL acceleration.'),
    ],
  },
  {
    id: 'virtual-memory-simulator',
    accession: 'A-010',
    title: 'VIRTUAL MEMORY PAGING SIMULATOR',
    period: '2025',
    category: 'code',
    format: 'DESKTOP OS SIMULATOR',
    shortDescription: 'Interactive Python MMU simulator visualizing virtual-to-physical address translation, page faults, and FIFO, LRU, and Optimal (Belady) page-replacement algorithms in real time.',
    tools: ['Python', 'CustomTkinter', 'Operating Systems'],
    status: 'available',
    media: [
      plate('vms-mmu', 'MMU + PAGE TABLE ENGINE', 'Step-by-step and batch reference-string simulation tracking hit ratio, page-fault bursts, and frame eviction traces.'),
    ],
  },
  {
    id: 'aetherflix-tizen-blueprint',
    accession: 'A-011',
    title: 'AETHERFLIX — $0 SMART TV STREAMING',
    period: '2026',
    category: 'code',
    format: 'SELF-HOSTING / TIZEN OS MIGRATION',
    shortDescription: 'Personal fork and deployment blueprint adapting a web streaming client to run at $0/month across Samsung Tizen TV (sideloaded `.wgt`) and Philips non-Android Smart TVs.',
    tools: ['Node.js', 'Docker', 'Tizen Studio (sdb)', 'Render', 'CORS / DNS'],
    status: 'available',
    media: [
      plate('aether-arch', 'DIRECT-PLAY ZERO-COST TOPOLOGY', 'Verified direct client streaming (no backend video proxying), ephemeral-safe client localStorage persistence, and Singapore edge hosting.'),
    ],
  },
  {
    id: 'pictotex-ocr-utility',
    accession: 'A-012',
    title: 'PICTOTEX — DESKTOP IMAGE-TO-TEXT OCR',
    period: '2025',
    category: 'code',
    format: 'PYTHON DESKTOP UTILITY',
    shortDescription: 'Lightweight local desktop tool combining OpenCV image preprocessing with Tesseract OCR inside a clean Tkinter interface for fast offline text extraction.',
    tools: ['Python', 'OpenCV', 'PyTesseract', 'Pillow', 'Tkinter'],
    status: 'available',
    media: [
      plate('pictotex-pipe', 'OPENCV + TESSERACT PIPELINE', 'Image preprocessing filters paired with instant scrollable OCR extraction and local output export.'),
    ],
  },
  {
    id: 'besser-mdse-banksampah',
    accession: 'A-013',
    title: 'BESSER LOW-CODE MDSE — BANK SAMPAH',
    period: '2026',
    category: 'document',
    format: 'MODEL-DRIVEN SOFTWARE ENGINEERING',
    shortDescription: 'Model-Driven Software Engineering experiment generating a full 9-entity Django waste-bank system directly from formal UML Class Diagrams using Besser v8.10.',
    tools: ['Besser Low-Code', 'UML Class Modeling', 'Django', 'Python'],
    status: 'available',
    media: [
      plate('mdse-model', '9-CLASS DOMAIN MODEL', 'Modeled Pengguna hierarchy (Admin, Pengelola, Petugas, Nasabah), BankSampah, JenisSampah, Komplain, and TransaksiPenyetoran into executable Django code.'),
    ],
  },
  {
    id: 'journey-chronology-registry',
    accession: 'A-014',
    title: 'CHRONOLOGY + VALIDATION MANIFEST',
    period: '2020 — PRESENT',
    category: 'document',
    format: 'TYPED SOURCE GOVERNANCE',
    shortDescription: 'Deterministic validation engine enforcing timeline order, single current-station invariants, privacy filtering, and verified source priority across all Journey entries.',
    tools: ['TypeScript', 'Deterministic Validation'],
    status: 'available',
    media: [
      plate('journey-registry-schema', 'SOURCE PRIORITY + PRIVACY', 'Automated checks prevent private contact leaks, speculative future dates, or unverified claims from reaching production views.'),
    ],
  },
  {
    id: 'responsible-ai-children',
    accession: 'A-015',
    title: 'INTRODUCING AI RESPONSIBLY TO CHILDREN',
    period: 'AUG 2026',
    category: 'misc',
    format: 'COMMUNITY SERVICE / ETHICS',
    shortDescription: 'Elementary school community service session using AI-generated line art for hands-on coloring while teaching kids internet safety, fact verification, and digital dignity.',
    tools: ['AI Literacy', 'Community Outreach', 'Responsible Tech'],
    status: 'available',
    media: [
      plate('komas-ai', 'ACCOUNTABILITY · HONESTY · DIGNITY', 'Framed AI as a creative helper rather than a replacement—encouraging children to verify AI claims and protect personal privacy online.'),
    ],
  },
  {
    id: 'shared-portrait-master',
    accession: 'A-016',
    title: 'SHARED PORTRAIT MASTER',
    period: '2026',
    category: 'misc',
    format: 'PNG / EDITORIAL PORTRAIT',
    shortDescription: 'The shared halftone-framed editorial portrait asset anchoring the Main Menu, STATUS screen, and Journey current-station dossier.',
    status: 'available',
    media: [
      { id: 'portrait-master', kind: 'image', label: 'HADYAN FACHRI', caption: 'Shared production portrait asset.', alt: 'Hadyan Fachri portrait', src: hadyanPortrait },
    ],
  },
] as const satisfies readonly ArchiveRecord[]

export function recordsForCategory(category: ArchiveFilter): readonly ArchiveRecord[] {
  if (category === 'all') return archiveRecords
  return archiveRecords.filter((record) => record.category === category)
}

export const archiveCategoryCounts = archiveCategories.reduce<Record<ArchiveFilter, number>>((counts, category) => {
  counts[category] = recordsForCategory(category).length
  return counts
}, { all: 0, design: 0, data: 0, code: 0, document: 0, misc: 0 })

export function archiveCategoryLabel(category: ArchiveCategory | ArchiveFilter) {
  return category.toUpperCase()
}
