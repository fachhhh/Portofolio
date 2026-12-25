export type SkillDomain = 'data' | 'software' | 'creative'
export type SkillStatus = 'CORE' | 'APPLIED' | 'WORKING' | 'EXPLORING'
export type SkillType = 'language' | 'tool' | 'framework' | 'discipline' | 'workflow' | 'platform' | 'library'

export interface SkillRecord {
  id: string
  name: string
  shortLabel: string
  domain: SkillDomain
  status: SkillStatus
  type: SkillType
  description: string
  related: string[]
  seenIn: string[]
  position: { x: number; y: number }
}

const skill = (record: SkillRecord): SkillRecord => record

export const skills: SkillRecord[] = [
  /* ── DATA DOMAIN (10 NODES) ─────────────────────────────────────────────── */
  skill({
    id: 'python', name: 'Python', shortLabel: 'PY', domain: 'data', status: 'CORE', type: 'language',
    description: 'Primary language across Computer Vision pipelines, ML benchmarks, FastAPI/Django backends, and data tooling.',
    related: ['pandas', 'pytorch-opencv', 'computer-vision', 'sql', 'django', 'fastapi'],
    seenIn: ['WorthFlow', 'Gingerbread CV', 'Multitenant AWS SaaS', 'Pokémon TCG AI', 'PicToTex OCR'],
    position: { x: 175, y: 54 },
  }),
  skill({
    id: 'pytorch-opencv', name: 'PyTorch / OpenCV', shortLabel: 'PT', domain: 'data', status: 'APPLIED', type: 'library',
    description: 'Applied for SIFT/RANSAC homography alignment, illumination normalization, EfficientNet-B0 transfer learning, and custom CNN training.',
    related: ['python', 'computer-vision', 'numpy'],
    seenIn: ['Gingerbread Visual Defect Inspection', 'Pokémon TCG AI', 'PicToTex OCR'],
    position: { x: 290, y: 66 },
  }),
  skill({
    id: 'pandas', name: 'Pandas', shortLabel: 'PD', domain: 'data', status: 'APPLIED', type: 'library',
    description: 'Used for dataset auditing, move-to-card aggregation, exploratory data analysis, and ETL cleaning pipelines.',
    related: ['python', 'numpy', 'matplotlib'],
    seenIn: ['Pokémon TCG AI', 'NBA Biz Lab', 'KASDAD EDA'],
    position: { x: 68, y: 152 },
  }),
  skill({
    id: 'numpy', name: 'NumPy', shortLabel: 'NP', domain: 'data', status: 'APPLIED', type: 'library',
    description: 'Core numerical array foundation underpinning image processing pipelines, matrix transforms, and ML feature prep.',
    related: ['pandas', 'pytorch-opencv', 'matplotlib', 'scikit-learn'],
    seenIn: ['Gingerbread Visual Defect Inspection', 'Pokémon TCG AI'],
    position: { x: 175, y: 215 },
  }),
  skill({
    id: 'computer-vision', name: 'Computer Vision', shortLabel: 'CV', domain: 'data', status: 'APPLIED', type: 'discipline',
    description: 'Hands-on visual inspection comparing classical feature geometry (SIFT/RANSAC/SVM) against fine-tuned and reference-aware CNNs.',
    related: ['python', 'pytorch-opencv', 'scikit-learn'],
    seenIn: ['Gingerbread Visual Defect Inspection', 'PicToTex OCR', 'Gemastik ICT Maritime Research'],
    position: { x: 290, y: 168 },
  }),
  skill({
    id: 'matplotlib', name: 'Matplotlib', shortLabel: 'MPL', domain: 'data', status: 'WORKING', type: 'library',
    description: 'Used for training curves, confusion matrices, difference-map diagnostics, and exploratory scatter/distribution plots.',
    related: ['pandas', 'numpy', 'scikit-learn'],
    seenIn: ['Gingerbread Visual Defect Inspection', 'Pokémon TCG AI', 'KASDAD EDA'],
    position: { x: 68, y: 296 },
  }),
  skill({
    id: 'sql', name: 'SQL / DuckDB', shortLabel: 'SQL', domain: 'data', status: 'APPLIED', type: 'language',
    description: 'Applied across PostgreSQL application schemas, SQLx typed queries, SQLite offline engines, and analytical Star Schemas.',
    related: ['python', 'power-bi', 'tableau'],
    seenIn: ['WorthFlow', 'Multitenant AWS SaaS', 'SEA Catering', 'NBA Biz Lab'],
    position: { x: 290, y: 278 },
  }),
  skill({
    id: 'scikit-learn', name: 'scikit-learn', shortLabel: 'SK', domain: 'data', status: 'WORKING', type: 'library',
    description: 'Applied for preprocessing pipelines, dimensionality reduction, SVM baselines, and leak-free classification evaluation.',
    related: ['numpy', 'matplotlib', 'computer-vision'],
    seenIn: ['Gingerbread Visual Defect Inspection', 'Pokémon TCG AI'],
    position: { x: 168, y: 378 },
  }),
  skill({
    id: 'power-bi', name: 'Power BI', shortLabel: 'PBI', domain: 'data', status: 'WORKING', type: 'tool',
    description: 'Used alongside Power Query and DAX to translate analytical datasets into executive KPI scorecards.',
    related: ['sql', 'tableau'],
    seenIn: ['NBA Biz Lab', 'Business Intelligence Labs'],
    position: { x: 98, y: 468 },
  }),
  skill({
    id: 'tableau', name: 'Tableau', shortLabel: 'TAB', domain: 'data', status: 'WORKING', type: 'tool',
    description: 'Used for visual analytics exploration, calculated fields, and comparative storytelling views.',
    related: ['sql', 'power-bi'],
    seenIn: ['Business Intelligence Labs', 'NBA Biz Lab'],
    position: { x: 278, y: 454 },
  }),

  /* ── SOFTWARE DOMAIN (16 NODES) ─────────────────────────────────────────── */
  skill({
    id: 'javascript', name: 'JavaScript', shortLabel: 'JS', domain: 'software', status: 'APPLIED', type: 'language',
    description: 'Applied across React ecosystems, Node.js services, Discord bots, and browser interaction tooling.',
    related: ['typescript', 'react'],
    seenIn: ['Portfolio Website', 'Mention Discord Bot', 'AetherFlix'],
    position: { x: 70, y: 52 },
  }),
  skill({
    id: 'typescript', name: 'TypeScript', shortLabel: 'TS', domain: 'software', status: 'CORE', type: 'language',
    description: 'Primary language for strict frontend architecture, state machines, 3D scene data contracts, and Next.js applications.',
    related: ['javascript', 'react', 'nextjs', 'git-github'],
    seenIn: ['Portfolio Website', 'Nexia Indonesia', 'Rangkul', 'SEA Catering'],
    position: { x: 180, y: 98 },
  }),
  skill({
    id: 'react', name: 'React', shortLabel: 'RE', domain: 'software', status: 'CORE', type: 'framework',
    description: 'Core interface engine across multi-screen state choreography, accessible components, Three.js scenes, and Next.js apps.',
    related: ['typescript', 'nextjs'],
    seenIn: ['Portfolio Website', 'Nexia Indonesia', 'Rangkul', 'SEA Catering'],
    position: { x: 290, y: 52 },
  }),
  skill({
    id: 'nextjs', name: 'Next.js', shortLabel: 'NX', domain: 'software', status: 'APPLIED', type: 'framework',
    description: 'Applied in multi-route App Router builds, hackathon platforms, and Rust-backed full-stack web apps.',
    related: ['react', 'typescript'],
    seenIn: ['Nexia Indonesia', 'Rangkul', 'SEA Catering', 'BuildingStore'],
    position: { x: 298, y: 158 },
  }),
  skill({
    id: 'django', name: 'Django', shortLabel: 'DJ', domain: 'software', status: 'APPLIED', type: 'framework',
    description: 'Applied to build tenant-isolated SaaS platforms, atomic auth flows, and MDSE-generated backend systems.',
    related: ['python', 'docker', 'aws-cloud', 'supabase-postgresql'],
    seenIn: ['Multitenant AWS SaaS', 'Besser Bank Sampah', 'SIZOPI', 'RiiPedia'],
    position: { x: 60, y: 182 },
  }),
  skill({
    id: 'fastapi', name: 'FastAPI', shortLabel: 'FA', domain: 'software', status: 'APPLIED', type: 'framework',
    description: 'Applied for async Python REST APIs with SQLAlchemy 2.0, Pydantic v2, JWKS auth, rate limiting, and AI OCR routing.',
    related: ['python', 'docker', 'supabase-postgresql'],
    seenIn: ['WorthFlow', 'Rangkul'],
    position: { x: 162, y: 222 },
  }),
  skill({
    id: 'rust', name: 'Rust', shortLabel: 'RS', domain: 'software', status: 'WORKING', type: 'language',
    description: 'Applied for strongly typed web backends using Actix-Web, Rocket, compile-time checked SQLx, and clean architecture patterns.',
    related: ['docker', 'supabase-postgresql'],
    seenIn: ['BuildingStore', 'SEA Catering (COMPFEST 17)'],
    position: { x: 288, y: 262 },
  }),
  skill({
    id: 'aws-cloud', name: 'AWS Cloud', shortLabel: 'AWS', domain: 'software', status: 'APPLIED', type: 'platform',
    description: 'Applied for EC2 production hosting, synchronous AWS Lambda CSV exports via boto3, and scheduled S3 backups.',
    related: ['django', 'docker', 'supabase-postgresql'],
    seenIn: ['Multitenant Product SaaS on AWS'],
    position: { x: 60, y: 294 },
  }),
  skill({
    id: 'docker', name: 'Docker', shortLabel: 'DK', domain: 'software', status: 'APPLIED', type: 'workflow',
    description: 'Used across multi-service Compose stacks (PostgreSQL, FastAPI/Django, Caddy HTTPS) and reproducible CI builds.',
    related: ['django', 'fastapi', 'aws-cloud', 'git-github'],
    seenIn: ['WorthFlow', 'Multitenant AWS SaaS', 'Rangkul', 'BuildingStore'],
    position: { x: 175, y: 332 },
  }),
  skill({
    id: 'supabase-postgresql', name: 'Supabase / Postgres', shortLabel: 'DB', domain: 'software', status: 'APPLIED', type: 'platform',
    description: 'Primary relational and auth stack across offline-first sync engines, Row Level Security, JSONB audit logs, and SaaS schemas.',
    related: ['fastapi', 'django', 'rust', 'aws-cloud'],
    seenIn: ['WorthFlow', 'Rangkul', 'Multitenant AWS SaaS', 'SEA Catering'],
    position: { x: 292, y: 368 },
  }),
  skill({
    id: 'git-github', name: 'Git / GitHub CI', shortLabel: 'GIT', domain: 'software', status: 'CORE', type: 'workflow',
    description: 'Daily version-control and CI/CD workflow spanning GitHub Actions test pipelines, multi-contributor branches, and deployment automation.',
    related: ['typescript', 'docker'],
    seenIn: ['WorthFlow', 'Rangkul', 'Portfolio Website', 'BuildingStore'],
    position: { x: 66, y: 398 },
  }),
  skill({
    id: 'flutter-dart', name: 'Flutter / Dart', shortLabel: 'FL', domain: 'software', status: 'APPLIED', type: 'framework',
    description: 'Applied to build WorthFlow across Android and Web using Riverpod, GoRouter, Drift SQLite, and offline sync queues.',
    related: ['fastapi', 'supabase-postgresql'],
    seenIn: ['WorthFlow — Family Financial OS'],
    position: { x: 172, y: 448 },
  }),
  skill({
    id: 'esp32-freertos', name: 'ESP32 / FreeRTOS', shortLabel: 'IOT', domain: 'software', status: 'WORKING', type: 'platform',
    description: 'Used to architect a 3-node Smart Server Room Monitor with ESP-NOW, multi-core FreeRTOS queues, PWM actuators, and MQTT telemetry.',
    related: ['docker'],
    seenIn: ['Smart Server Room Monitor'],
    position: { x: 66, y: 492 },
  }),
  skill({
    id: 'java', name: 'Java / Spring', shortLabel: 'JV', domain: 'software', status: 'WORKING', type: 'language',
    description: 'Used across university object-oriented engineering, profiling exercises, and enterprise coursework.',
    related: ['git-github'],
    seenIn: ['Advanced Programming Labs'],
    position: { x: 288, y: 468 },
  }),
  skill({
    id: 'go', name: 'Go', shortLabel: 'GO', domain: 'software', status: 'EXPLORING', type: 'language',
    description: 'Explored in computer networking and concurrent server exercises.',
    related: ['rust'],
    seenIn: ['Computer Networks Labs'],
    position: { x: 185, y: 516 },
  }),

  /* ── CREATIVE DOMAIN (10 NODES) ─────────────────────────────────────────── */
  skill({
    id: 'ui-ux-design', name: 'UI/UX Design', shortLabel: 'UX', domain: 'creative', status: 'CORE', type: 'discipline',
    description: 'Central practice bridging user research, instructional UX, wireframing, and expressive high-clarity interfaces.',
    related: ['figma', 'design-systems', 'interaction-design'],
    seenIn: ['Portfolio Website', 'Nexia Indonesia', 'Mochi', 'Rangkul', 'WorthFlow'],
    position: { x: 180, y: 52 },
  }),
  skill({
    id: 'figma', name: 'Figma', shortLabel: 'FIG', domain: 'creative', status: 'CORE', type: 'tool',
    description: 'Primary design environment for wireframes, Hi-Fi prototypes, component libraries, and visual brand systems.',
    related: ['ui-ux-design', 'design-systems', 'figma-make'],
    seenIn: ['Nexia Indonesia', 'Mochi Hi-Fi', 'BETIS 2025', 'Rangkul', 'OH Fasilkom 24'],
    position: { x: 78, y: 146 },
  }),
  skill({
    id: 'design-systems', name: 'Design Systems', shortLabel: 'DS', domain: 'creative', status: 'CORE', type: 'discipline',
    description: 'Architected formal token-driven design systems across both restrained enterprise sites and neo-brutalist web experiences.',
    related: ['ui-ux-design', 'figma', 'interaction-design'],
    seenIn: ['Portfolio Website', 'Nexia Indonesia DS v1 & v2', 'BETIS 2025 Visual System'],
    position: { x: 186, y: 220 },
  }),
  skill({
    id: 'figma-make', name: 'Figma Make / AI UX', shortLabel: 'FM', domain: 'creative', status: 'APPLIED', type: 'tool',
    description: 'Used for rapid interactive prototyping, design-to-code validation, and iterative motion testing.',
    related: ['figma', 'lovable'],
    seenIn: ['Portfolio Website', 'Nexia Indonesia Prototype'],
    position: { x: 292, y: 144 },
  }),
  skill({
    id: 'interaction-design', name: 'Interaction Design', shortLabel: 'IX', domain: 'creative', status: 'CORE', type: 'discipline',
    description: 'Applied through JRPG screen transitions, keyboard navigation, focus restoration, tactile audio cues, and reduced-motion parity.',
    related: ['design-systems', 'visual-design', 'godot-gdscript'],
    seenIn: ['Portfolio Website', 'Singularity Gamevidia', 'Nexia Indonesia'],
    position: { x: 78, y: 308 },
  }),
  skill({
    id: 'visual-design', name: 'Visual Design', shortLabel: 'VD', domain: 'creative', status: 'CORE', type: 'discipline',
    description: 'Led 9–10 person campus creative teams across branding, event spatial signage, editorial magazines, and digital campaigns.',
    related: ['interaction-design', 'affinity', 'canva'],
    seenIn: ['BETIS 2025', 'COMPFEST 16', 'BEM Boolean 37', 'Portfolio Website'],
    position: { x: 215, y: 342 },
  }),
  skill({
    id: 'godot-gdscript', name: 'Godot / GDScript', shortLabel: 'GD', domain: 'creative', status: 'WORKING', type: 'framework',
    description: 'Used to engineer Singularity, a data-driven 480×270 pixel-drawing tactical battler for Gamevidia Arkavidia 11.0.',
    related: ['interaction-design', 'visual-design'],
    seenIn: ['Singularity — Pixel-Drawing Battler'],
    position: { x: 298, y: 256 },
  }),
  skill({
    id: 'lovable', name: 'Lovable', shortLabel: 'LOV', domain: 'creative', status: 'EXPLORING', type: 'tool',
    description: 'Explored for rapid UI concept validation and early product layout experiments.',
    related: ['figma-make'],
    seenIn: [],
    position: { x: 296, y: 446 },
  }),
  skill({
    id: 'affinity', name: 'Affinity', shortLabel: 'AFF', domain: 'creative', status: 'WORKING', type: 'tool',
    description: 'Used for editorial layout, print-ready graphic assets, and crisp vector/raster visual composition.',
    related: ['visual-design', 'canva'],
    seenIn: ['BETIS Visual Assets', 'BEM Media'],
    position: { x: 96, y: 448 },
  }),
  skill({
    id: 'canva', name: 'Canva', shortLabel: 'CNV', domain: 'creative', status: 'APPLIED', type: 'tool',
    description: 'Applied for collaborative organizational media templates, quick pitch decks, and cross-division social campaigns.',
    related: ['visual-design', 'affinity'],
    seenIn: ['BEM Fasilkom UI Media', 'Rangkul Pitch Deck', 'Mochi Deck'],
    position: { x: 196, y: 492 },
  }),
]

export const skillById = new Map(skills.map((item) => [item.id, item]))
export const skillsByDomain = (domain: SkillDomain) => skills.filter((item) => item.domain === domain)
