import gingerbreadReferences from '../assets/quests/gingerbread-references.webp'
import saasProducts from '../assets/quests/saas-products.webp'
import saasExport from '../assets/quests/saas-export.webp'
import saasTests from '../assets/quests/saas-tests.webp'
import buildingstoreComponent from '../assets/quests/buildingstore-component.webp'
import buildingstoreCode from '../assets/quests/buildingstore-code.webp'
import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 'worthflow',
    index: '01',
    title: 'WORTHFLOW — FAMILY FINANCIAL OS',
    subtitle: 'Offline-first family finance platform with AI receipt OCR, bank email parsing, and multi-asset net worth tracking.',
    summary: 'A mobile-first, offline-first personal and family financial operating system combining Flutter, FastAPI, Supabase PostgreSQL, and Gemini/Vertex AI OCR to consolidate daily cash flow and net worth.',
    questType: 'main-quest',
    category: 'product',
    status: 'active',
    year: '2026',
    versionLabel: 'MVP BETA 1.0',
    role: ['Product Architecture', 'Full-Stack Engineering', 'UI/UX Design'],
    platform: ['Android', 'Web Admin'],
    stack: ['Flutter', 'Riverpod', 'Drift (SQLite)', 'FastAPI', 'SQLAlchemy Async', 'Supabase PostgreSQL', 'Vertex AI / Gemini OCR', 'Docker', 'GitHub Actions'],
    coverAlt: 'WorthFlow Family Financial OS product architecture package',
    screenshots: [
      {
        id: 'worthflow-sync',
        label: '01 OFFLINE-FIRST ENGINE',
        caption: 'Local Drift (SQLite) storage with FIFO pending sync queue, automatic retry, Last-Write-Wins conflict handling, and explicit sync indicators.',
        alt: 'WorthFlow offline-first transaction and sync engine plate',
      },
      {
        id: 'worthflow-ocr',
        label: '02 AI RECEIPT OCR + BANK PARSING',
        caption: 'Gemini / Vertex AI receipt extraction with heuristic offline fallback plus Gmail ingestion for BCA and wondr by BNI notifications into a Human-in-the-Loop review flow.',
        alt: 'WorthFlow AI receipt OCR and bank ingestion workflow plate',
      },
      {
        id: 'worthflow-networth',
        label: '03 FAMILY NET WORTH + RBAC',
        caption: 'Multi-asset tracking (cash, bank, e-wallet, gold, crypto, stock, property, loan), role-based family permissions, immutable JSONB audit logs, and CSV/XLSX/Sheets export.',
        alt: 'WorthFlow net worth dashboard and governance architecture plate',
      },
    ],
    overview: [
      'WorthFlow is an end-to-end Family Financial Operating System built to bring fragmented household cash flow, receipts, bank notifications, and asset valuations into one verifiable workspace.',
      'Designed around real household constraints—intermittent connectivity, multiple family roles including non-login dependents, and messy Indonesian bank/receipt formats—the MVP reached beta readiness backed by 46 engineering documents and 10 Architecture Decision Records.',
    ],
    problem: [
      'Household finances usually split across multiple banks, e-wallets, paper receipts, and spreadsheets, making it hard for families to see net cash flow or net worth without tedious manual entry.',
      'Purely cloud-dependent finance apps break during poor connectivity, while unverified AI extraction risks silently corrupting financial records.',
    ],
    contribution: [
      'Authored the full product vision, PRD, ERD, API contracts, security specification, and 10 Architecture Decision Records before and during implementation.',
      'Built the Flutter mobile/web client (Riverpod, GoRouter, Drift SQLite) and asynchronous FastAPI backend with Supabase JWKS (ES256) JWT verification, sliding-window rate limiting, and GitHub Actions CI.',
      'Implemented receipt OCR routing with human review drafts, Indonesian bank notification parsers (BCA and wondr by BNI), multi-sheet Excel/Google Sheets exports, and resolved 16 UAT bugs ahead of beta testing.',
    ],
    process: [
      'Established a strict spec-first engineering workflow with 46 versioned documents covering domain boundaries, RBAC isolation (`owner`, `parent`, `child`, `viewer`), and offline conflict resolution.',
      'Engineered a local-first Drift SQLite layer with a FIFO pending queue and deduplication keys (`UNIQUE provider_message_id`) so offline edits and repeated email syncs stay idempotent.',
      'Added production-hardening middleware (security headers, strict CORS, tiered rate limits for default/OCR/email sync) and automated CI running `pytest`, Alembic migration checks, `flutter analyze`, and `flutter test`.',
    ],
    outcome: [
      'Completed MVP across Android and Web Admin with verified sync engine, Categories UI, Dark Mode polish, multi-asset net worth analytics, and an owner Admin Monitoring Console.',
      'Ready for a 30-day Family Beta phase with reproducible Docker Compose deployment and full automated test suites across backend and client.',
    ],
    reflection: [
      'Designing offline-first synchronization and human-verified AI extraction proved that trustworthiness in fintech comes from boring, deterministic invariants—idempotency keys, audit logs, and explicit review states—far more than flashy automation.',
    ],
    actions: [
      { label: 'VIEW GITHUB REPOSITORY', href: 'https://github.com/fachhhh/WorthFlow', kind: 'repository' },
    ],
    accent: 'yellow',
  },
  {
    id: 'rangkul',
    index: '02',
    title: 'RANGKUL — AI CARE COMPANION',
    subtitle: 'Garuda Hacks 7.0 AI companion guiding Indonesian families raising children with special developmental needs.',
    summary: 'Built for Garuda Hacks 7.0, Rangkul pairs a modular-monolith Python backend and Next.js frontend with RAG-grounded guidance, personalized care roadmaps, and a regional service directory.',
    questType: 'main-quest',
    category: 'product',
    status: 'completed',
    year: '2026',
    versionLabel: 'GARUDA HACKS 7.0',
    role: ['Product Design', 'Frontend Engineering', 'System Architecture'],
    platform: ['Web', 'Mobile-First'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Python Modular Monolith', 'PostgreSQL', 'RAG + AI SDK', 'Docker'],
    coverAlt: 'Rangkul AI Care Companion Garuda Hacks 7.0 package artwork',
    screenshots: [
      {
        id: 'rangkul-onboarding',
        label: '01 FAMILY ONBOARDING + ROADMAP',
        caption: 'Guided child-profile onboarding that synthesizes an actionable weekly and monthly care roadmap tailored to developmental needs.',
        alt: 'Rangkul personalized onboarding and care roadmap workflow plate',
      },
      {
        id: 'rangkul-rag',
        label: '02 KNOWLEDGE-BASE RAG ASSISTANT',
        caption: 'Grounded Q&A over curated WHO and Indonesian Ministry of Health references with explicit boundaries emphasizing professional medical care.',
        alt: 'Rangkul RAG AI assistant with trusted medical knowledge base plate',
      },
      {
        id: 'rangkul-directory',
        label: '03 SERVICE + AID DIRECTORY',
        caption: 'Filterable directory of hospitals, therapy clinics, special-needs schools (SLB), and government assistance programs tailored to economic context.',
        alt: 'Rangkul hospital, therapy, and government aid directory plate',
      },
    ],
    overview: [
      'Rangkul ("Embrace") is a digital companion built during Garuda Hacks 7.0 to support Indonesian parents navigating the first confusing steps after discovering a child has special developmental needs.',
      'Rather than acting as a generic chatbot, Rangkul combines structured onboarding, a personalized early-intervention roadmap, a citation-backed RAG assistant, a progress journal, and a filterable directory of real care services.',
    ],
    problem: [
      'Roughly 8.5% of Indonesia\'s population lives with a disability, yet parents frequently face fragmented information, high anxiety, and limited visibility into nearby therapy clinics, SLBs, or government support—especially outside major urban centers.',
      'Generic AI chatbots risk giving unverified advice without local institutional context or clear safety boundaries.',
    ],
    contribution: [
      'Co-designed the product narrative, pitch deck, mobile-first UX flows, and clear visual separation between core utility workflows and AI-assisted features.',
      'Worked on the Next.js 16 + React 19 frontend, hospital/therapy interface polish, and alignment with the modular-monolith Python backend and Vercel/Railway CI/CD pipelines.',
    ],
    process: [
      'Scoped the hackathon build around a clean modular monolith (`identity`, care roadmap, RAG assistant, directory) so domain boundaries stayed clean without microservice overhead.',
      'Grounded the AI assistant on a curated Indonesian/WHO knowledge base with strict medical-disclaimer framing ("assisting, never replacing professionals").',
      'Ran Dockerized PostgreSQL locally with SQLite test fallbacks, automated Vitest/Pytest checks, and refined therapy-directory usability before final demo submission.',
    ],
    outcome: [
      'Shipped a working full-stack prototype, demo video, architecture documentation, and 11-slide pitch deck for Garuda Hacks 7.0.',
      'Validated an inclusive product architecture ready to extend toward shared caregiver-to-therapist progress reports.',
    ],
    reflection: [
      'Building healthcare-adjacent AI under hackathon time pressure sharpened my discipline around scope cuts: nailing one trustworthy Parent/Caregiver workflow beats half-building five roles.',
    ],
    actions: [
      { label: 'VIEW GITHUB REPOSITORY', href: 'https://github.com/PacilHore-GH/rangkul', kind: 'repository' },
    ],
    accent: 'green',
  },
  {
    id: 'gingerbread-cv',
    index: '03',
    title: 'GINGERBREAD VISUAL DEFECT INSPECTION',
    subtitle: 'Rigorous A/B benchmark comparing classical Computer Vision against Transfer Learning and Reference-Aware CNNs.',
    summary: 'A Computer Vision engineering study recognizing 7 cookie designs and detecting subtle print defects from RGB images alone—contrasting SIFT/RANSAC homography pipelines against EfficientNet-B0 and a hybrid Reference-Aware CNN.',
    questType: 'research-log',
    category: 'data',
    status: 'completed',
    year: '2026',
    versionLabel: 'CV BENCHMARK 2026',
    role: ['Computer Vision', 'ML Engineering', 'Experimental Evaluation'],
    platform: ['Python', 'Jupyter / Google Colab'],
    stack: ['Python', 'OpenCV', 'PyTorch', 'SIFT & RANSAC', 'Homography', 'scikit-learn (SVM)', 'EfficientNet-B0', 'Reference-Aware CNN'],
    coverSrc: gingerbreadReferences,
    coverAlt: 'Gingerbread CV 7 official reference classes and classical vs deep learning benchmark sheet',
    screenshots: [
      {
        id: 'gb-references',
        label: '01 SEVEN REFERENCE CLASSES',
        caption: 'Contact sheet of the seven official reference cookie designs used as geometric and visual ground truth for alignment and defect comparison.',
        src: gingerbreadReferences,
        alt: 'Seven official gingerbread cookie reference classes',
      },
      {
        id: 'gb-classical',
        label: '02 SIFT + RANSAC + ILLUMINATION NORM',
        caption: 'Multi-stage SIFT matching with Lowe ratio test, RANSAC homography alignment, illumination normalization, pixel difference maps, and handcrafted SVM comparison.',
        alt: 'Classical CV SIFT and RANSAC homography defect pipeline plate',
      },
      {
        id: 'gb-deep',
        label: '03 EFFICIENTNET-B0 VS REF-AWARE CNN',
        caption: 'Strict leak-free evaluation comparing fine-tuned EfficientNet-B0 against a Reference-Aware CNN trained directly on aligned difference maps.',
        alt: 'Deep learning EfficientNet-B0 and Reference-Aware CNN comparison plate',
      },
    ],
    overview: [
      'Developed for CSCE604133 Computer Vision at Universitas Indonesia, this 196-cell experimental benchmark tackles single-cookie design identification and perfect-vs-defective quality inspection using only RGB imagery and 7 official reference plates.',
      'Because pose shifts, scale changes, and harsh illumination make naive pixel differencing fail immediately, the study systematically benchmarks classical geometric vision against modern convolutional architectures.',
    ],
    problem: [
      'Industrial visual inspection under varying camera angles and lighting cannot compare raw pixels directly without triggering massive false positives.',
      'Conversely, naive deep-learning models can easily overfit lighting artifacts or leak test thresholds unless every split, augmentation, and calibration step is strictly controlled.',
    ],
    contribution: [
      'Built the full classical pipeline: multi-design SIFT keypoint matching, Lowe ratio filtering, RANSAC homography warping, illumination normalization, threshold tuning (`S1`/`S2`), silhouette baseline, and handcrafted feature SVM.',
      'Implemented and evaluated both deep-learning contenders—fine-tuned `EfficientNet-B0` (DL1) and a hybrid `Reference-Aware CNN` (DL2) fed by SIFT/RANSAC difference maps—alongside lighting stress tests and hidden-test inference.',
    ],
    process: [
      'Audited dataset class distributions, defect categories, and geometric distortions before writing any classifier.',
      'Measured homography alignment accuracy against ground truth, verified each illumination normalization stage on train/val splits, and tracked per-defect recall plus Balanced Accuracy.',
      'Enforced zero data leakage: all threshold selection occurred strictly on validation splits, holding out test evaluation and generating reproducible submission CSVs for the unlabeled hidden split.',
    ],
    outcome: [
      'Delivered a transparent, reproducible A/B evaluation showing exactly where geometric alignment amplifies CNN sensitivity and where classical pipelines break under extreme lighting stress.',
      'Produced saved checkpoints, failure-mode visual diagnostics, and complete hidden-test predictions for both non-deep and deep models.',
    ],
    reflection: [
      'Hybridizing classical geometry (SIFT/RANSAC alignment) with deep visual discrimination (Reference-Aware CNN) reinforced a core lesson: domain structure and clean evaluation discipline beat throwing a bigger black box at noisy pixels.',
    ],
    actions: [
      { label: 'INTERNAL RESEARCH LOG', kind: 'case-study' },
    ],
    accent: 'blue',
  },
  {
    id: 'nexia-indonesia',
    index: '04',
    title: 'NEXIA INDONESIA — WEB REVAMP & DS',
    subtitle: 'End-to-end corporate web redesign, dual design system (v1 Corporate + v2 Editorial Bold), and Next.js 16 build.',
    summary: 'Full UX architecture, dual-direction Design System, and multi-route Next.js frontend crafted for PT Nexia Indonesia Advisory Services across Technology, Operations, Finance & Risk, and Data & AI.',
    questType: 'main-quest',
    category: 'design',
    status: 'prototype',
    year: '2026',
    versionLabel: 'DESIGN SYSTEM V1+V2',
    role: ['UI/UX Design', 'Design Systems', 'Frontend Engineering'],
    platform: ['Web', 'Responsive Desktop & Mobile'],
    stack: ['Figma', 'Next.js 16', 'React 19', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'IBM Plex Sans'],
    coverAlt: 'Nexia Indonesia corporate web revamp and design system package artwork',
    screenshots: [
      {
        id: 'nexia-wireframe',
        label: '01 IA + LO-FI WIREFRAMES',
        caption: 'Information architecture and clickable low-fidelity wireframes mapping four enterprise advisory pillars into clear decision paths.',
        alt: 'Nexia Indonesia information architecture and wireframe system plate',
      },
      {
        id: 'nexia-ds',
        label: '02 COLOR SHEET + DESIGN SYSTEM V1/V2',
        caption: 'Strict Yellow/White/Gray brand token sheet, semantic typography scale (IBM Plex Sans), restrained v1 specs, and bold editorial Concept B v2 guidelines.',
        alt: 'Nexia Indonesia color sheet and dual design system documentation plate',
      },
      {
        id: 'nexia-next',
        label: '03 NEXT.JS 16 PRODUCTION SHELL',
        caption: 'Implemented multi-route Next.js App Router build (`/about`, `/services`, `/experience`, `/insights`, `/careers`, `/contact`) with Framer Motion choreography and SEO routes.',
        alt: 'Nexia Indonesia Next.js 16 frontend implementation plate',
      },
    ],
    overview: [
      'PT Nexia Indonesia Advisory Services operates across regulated banking, risk, operations, and Data & AI transformation. This revamp translates their institutional positioning into a structured, contemporary digital presence.',
      'The engagement spanned discovery from the 2026 Banking Company Profile, wireframing, two formal Design System specifications, and a production-grade Next.js 16 implementation.',
    ],
    problem: [
      'Enterprise advisory sites often drown decision-makers in vague consulting jargon or inconsistent visual templates that fail to convey technical rigor.',
      'The brand needed a restrained, authoritative Yellow/White/Gray identity capable of scaling across service lines, insights, and recruitment without losing editorial punch.',
    ],
    contribution: [
      'Authored the Information Architecture, Lo-Fi Wireframe specification, UI Color Sheet, Design System v1, and Design System v2 (Concept B — Bold editorial language).',
      'Built the Next.js 16 + React 19 + Framer Motion codebase translating Figma typography tokens directly into semantic CSS classes across 7 application routes plus `sitemap.ts` and `robots.ts`.',
    ],
    process: [
      'Synthesized the 2026 corporate profile into four clear capability pillars: Technology & Digital Transformation, Operations & Process, Finance & Risk, and Data & AI.',
      'Defined strict semantic color boundaries—reserving Red and Green strictly for system states—and documented reusable editorial grids for manual Figma recreation.',
      'Implemented the live prototype in Vite/Figma Make for rapid review before porting the verified component grammar into a clean Next.js App Router repository.',
    ],
    outcome: [
      'Delivered complete, handoff-ready Design System documentation (v1 & v2), responsive wireframes, and a multi-page Next.js frontend ready for content integration.',
    ],
    reflection: [
      'Working on an institutional advisory brand right beside my loud JRPG personal portfolio taught me range: great design systems adapt voice to the audience while keeping structural rigor identical.',
    ],
    actions: [
      { label: 'DESIGN SYSTEM + NEXT.JS PROTOTYPE', kind: 'case-study' },
    ],
    accent: 'pink',
  },
  {
    id: 'multitenant-aws-saas',
    index: '05',
    title: 'MULTITENANT PRODUCT SAAS ON AWS',
    subtitle: 'Tenant-isolated Django SaaS deployed with Docker Compose, Caddy HTTPS, AWS Lambda CSV export, and S3 backups.',
    summary: 'A production-structured Cloud Computing project implementing tenant-scoped inventory management in Django + PostgreSQL 16, orchestrated via Docker Compose & Caddy on AWS EC2 with synchronous AWS Lambda CSV exports.',
    questType: 'side-quest',
    category: 'software',
    status: 'completed',
    year: '2026',
    versionLabel: 'AWS + DOCKER',
    role: ['Backend Engineering', 'Cloud & DevOps', 'Security Testing'],
    platform: ['Web', 'AWS EC2 / Lambda / S3'],
    stack: ['Django', 'Python 3.12', 'PostgreSQL 16', 'Docker Compose', 'Gunicorn', 'Caddy', 'AWS Lambda (boto3)', 'AWS S3'],
    coverSrc: saasProducts,
    coverAlt: 'Multitenant Product SaaS dashboard showing tenant-scoped product inventory',
    screenshots: [
      {
        id: 'saas-dashboard',
        label: '01 TENANT-SCOPED INVENTORY',
        caption: 'Product catalog strictly scoped to the authenticated tenant via TenantRequiredMixin; cross-tenant URL manipulation returns 404.',
        src: saasProducts,
        alt: 'Multitenant SaaS product inventory view for Toko Testing',
      },
      {
        id: 'saas-export',
        label: '02 SERVERLESS LAMBDA EXPORT',
        caption: 'POST-only export trigger invoking AWS Lambda synchronously via boto3 to generate tenant-isolated CSV downloads.',
        src: saasExport,
        alt: 'Multitenant SaaS AWS Lambda CSV export trigger view',
      },
      {
        id: 'saas-tests',
        label: '03 TENANT ISOLATION TEST SUITE',
        caption: 'Automated 10-case Django test suite validating auth guards, cross-tenant edit/delete 404 isolation, atomic signup, and export payloads.',
        src: saasTests,
        alt: 'Multitenant SaaS automated Django unit test execution results',
      },
    ],
    overview: [
      'Built for the Cloud Computing course at Fasilkom UI, this multitenant SaaS lets multiple independent businesses register tenants, manage isolated product catalogs, and export inventory reports via AWS serverless infrastructure.',
      'The stack runs cleanly both locally (automatic SQLite fallback) and in cloud production via Docker Compose, Gunicorn, PostgreSQL 16, and Caddy automatic TLS.',
    ],
    problem: [
      'Shared-database SaaS platforms fail catastrophically when a single missing queryset filter exposes another tenant\'s records or allows cross-tenant edits.',
      'Deploying reliably on a single EC2 node also requires clean TLS termination, automated migrations, zero hardcoded secrets, and off-instance backups.',
    ],
    contribution: [
      'Engineered the Django `Tenant`, custom `User`, and `Product` data model with atomic tenant registration and strict `TenantRequiredMixin` queryset filtering.',
      'Configured the 3-service Docker Compose stack (`postgres:16-alpine`, `web` running Gunicorn, and `caddy` reverse proxy for `kowan-saas.duckdns.org`) plus `boto3` AWS Lambda export integration.',
      'Wrote 10 automated tests proving cross-tenant isolation, 403/404 authorization boundaries, and POST-only export validation, alongside comprehensive deployment and limitations documentation.',
    ],
    process: [
      'Separated local development convenience (SQLite fallback when `DB_HOST` is unset) from hardened production configuration (`DEBUG=False`, env-driven secrets, CSRF trusted origins).',
      'Migrated reverse proxy configuration from raw Nginx to Caddy for automatic HTTPS certificate management.',
      'Documented architectural trade-offs honestly—including row-level application filtering vs schema-level isolation and single-node scaling limits.',
    ],
    outcome: [
      'Successfully deployed live on AWS EC2 with working HTTPS, verified cross-tenant security boundaries, working Lambda CSV export, scheduled S3 database backups, and 10/10 passing automated tests.',
    ],
    reflection: [
      'Writing down explicit architectural limitations alongside the implementation made the system stronger and clearer to operate—good cloud engineering means knowing exactly where your current topology stops scaling.',
    ],
    actions: [
      { label: 'CLOUD ARCHITECTURE REPORT', kind: 'case-study' },
    ],
    accent: 'green',
  },
  {
    id: 'singularity-gamevidia',
    index: '06',
    title: 'SINGULARITY — PIXEL-DRAWING BATTLER',
    subtitle: 'Godot 4.7 real-time tactical battler for Arkavidia 11.0 Gamevidia where every army is drawn pixel by pixel.',
    summary: 'An experimental monochrome ink-on-paper game built around a "Back to Basics" constraint: draw pixel armies inside plots, detect geometric buff patterns, and fight alongside them using spring-physics lasso and tether mechanics.',
    questType: 'experiment',
    category: 'experiment',
    status: 'in-progress',
    year: '2026',
    versionLabel: 'GAMEVIDIA 11.0',
    role: ['Game Design', 'Systems Architecture', 'GDScript Engineering'],
    platform: ['Desktop', 'Godot 4.7 (480×270)'],
    stack: ['Godot 4.7', 'GDScript', 'Data-Driven Resources (.tres)', 'Signal Architecture', 'Pixel Art'],
    coverAlt: 'Singularity pixel-drawing battler Godot 4.7 package artwork',
    screenshots: [
      {
        id: 'singularity-draw',
        label: '01 SHAPE-TO-STATS DRAWING',
        caption: 'Draw armies pixel by pixel inside active plots using Ink currency: HP scales with pixel count, ATK with edge pixels, and speed inversely with width.',
        alt: 'Singularity shape-to-stats drawing loop diagram plate',
      },
      {
        id: 'singularity-patterns',
        label: '02 DATA-DRIVEN PATTERN DETECTOR',
        caption: 'Rotation-invariant pattern detector (2×2 block, line-3, T-shape, spell runes) emitting pure signals with zero hard-coded gameplay logic via DataRegistry.',
        alt: 'Singularity decoupled pattern registry and buff architecture plate',
      },
      {
        id: 'singularity-tactics',
        label: '03 LASSO + TETHER WAVE COMBAT',
        caption: 'Real-time wave combat with 30% slow-motion drawing, air-hockey glide lassoing, spring-delayed army tethering, and external playtest validation (Q-04).',
        alt: 'Singularity lasso, tether, and wave combat mechanics plate',
      },
    ],
    overview: [
      'Singularity began as a narrative drawing adventure and was deliberately retconned mid-sprint into a razor-focused real-time battler for Gamevidia (Arkavidia 11.0): "draw your army pixel by pixel, tether it, lasso it, and fight beside it."',
      'Rendered in a crisp 480×270 monochrome ink-on-paper palette, every combat statistic and tactical buff emerges directly from the geometry of shapes the player draws.',
    ],
    problem: [
      'The initial narrative prototype had charming drawing feel but lacked a replayable core gameplay loop and coupled story scripts tightly inside individual stencil scenes.',
      'Pivoting mid-sprint required salvaging the responsive 8-directional grid feel while rebuilding systems to be 100% data-driven so new patterns, roles, and waves could be tuned without touching code.',
    ],
    contribution: [
      'Authored the mid-sprint architectural retcon contract, decoupled signal-only drawing and pattern detection rules, and the `DataRegistry` extensibility guide (`Q-06`).',
      'Designed the shape-to-stats economy (`1 pixel = 1 ink`), role mechanics (Striker, Guardian damage absorption, Medic), and external blind-playtest protocol (`Q-04`) measuring unspoiled pattern discovery.',
    ],
    process: [
      'Enforced a strict four-point architecture contract: drawing/pattern detectors emit signals only, content lives exclusively in `.tres` data files, and every incremental commit preserves a runnable build.',
      'Replaced strict zero-error stencil validation with rotation-tolerant pattern-anywhere detection plus a helpful "1 pixel short" near-miss preview.',
      'Documented design experiments and playtest telemetry on active development branches to balance ink economy and lasso physics feel.',
    ],
    outcome: [
      'Established a clean, extensible Godot 4.7 gameplay spine where adding new patterns, buffs, roles, or waves requires zero GDScript modifications.',
    ],
    reflection: [
      'Game engineering exposes messy coupling faster than almost any other medium—treating gameplay rules as pure data + signals turned a risky mid-sprint pivot into a joy to iterate on.',
    ],
    actions: [
      { label: 'GAME DESIGN + ARCHITECTURE LOG', kind: 'build-log' },
    ],
    accent: 'red',
  },
  {
    id: 'mochi-japanese-learning',
    index: '07',
    title: 'MOCHI — ADAPTIVE JAPANESE LEARNING',
    subtitle: 'Knowledge-Tracing (BKT) Japanese language platform grounded in JF Standard & Irodori for Indonesia-to-Japan learners.',
    summary: 'An EdTech product design & Hi-Fi prototype personalizing Japanese learning paths for pre-departure students and Tokyo professionals using Bayesian Knowledge Tracing, real-life roleplay, and Mayer multimedia principles.',
    questType: 'side-quest',
    category: 'design',
    status: 'completed',
    year: '2026',
    versionLabel: 'HI-FI PROTOTYPE',
    role: ['Product Design', 'Instructional UX', 'Hi-Fi Prototyping'],
    platform: ['Mobile', 'Web'],
    stack: ['Figma', 'Bayesian Knowledge Tracing (BKT)', 'JF Standard / Irodori A1', 'Constructivist UX', 'AI Roleplay'],
    coverAlt: 'Mochi adaptive Japanese learning platform package artwork',
    screenshots: [
      {
        id: 'mochi-personas',
        label: '01 DUAL LEARNER JOURNEYS',
        caption: 'Adaptive pathways distinguishing pre-departure scholarship students (Can-do A1 modules, campus roleplay) from working engineers in Tokyo (authentic reading, mistake log, BKT dashboard).',
        alt: 'Mochi dual persona and adaptive pathway design plate',
      },
      {
        id: 'mochi-bkt',
        label: '02 BKT MASTERY LOOP',
        caption: 'Three-stage personalization loop: goal-setting pretest, micro-assessment across procedures, and real-time Bayesian Knowledge Tracing skill adaptation.',
        alt: 'Mochi Bayesian Knowledge Tracing instructional architecture plate',
      },
      {
        id: 'mochi-hifi',
        label: '03 HI-FI SPEAKING + JLPT CENTER',
        caption: 'Interactive Figma prototype featuring Home learning paths, micro-lesson cards, Mochi AI conversational speaking practice, and JLPT tracking.',
        alt: 'Mochi Hi-Fi prototype screens and speaking AI plate',
      },
    ],
    overview: [
      'Mochi ("Mochiron desu") was designed for Computer-Assisted Instruction (Pengajaran Berbantuan Komputer) at Fasilkom UI to close the gap between gamified trivia apps and real life in Japan.',
      'With Indonesian residents in Japan surging nearly 4× since 2019 (over 266,000 by late 2025), learners need structured, context-aware Japanese rather than one-size-fits-all vocabulary drills.',
    ],
    problem: [
      'Apps like Duolingo gamify isolated phrases detached from daily Japanese workplace/campus contexts, while flashcard tools like Anki force learners to build their own curriculum.',
      'A pre-departure master\'s student and a software engineer already living in Tokyo get forced down the exact same static lesson tree.',
    ],
    contribution: [
      'Co-authored the instructional design, dual-persona research (Yanti & Yanto), JF Standard / Irodori Starter module mapping (3 CEFR A1 modules), and learning-theory synthesis (Behaviorism, Cognitivism, Constructivism, Self-Regulated Learning).',
      'Designed high-fidelity interactive screens for the learning home, micro-cards, Mochi AI speaking roleplay, BKT statistics dashboard, and JLPT center.',
    ],
    process: [
      'Synthesized peer-reviewed literature on BKT (Corbett & Anderson), Mobile-Assisted Language Learning, Duolingo gamification limits, and JF Standard Can-do statements.',
      'Structured cognitive, psychomotor, and affective competencies across 45-minute thematic modules ("Landing in Tokyo", "First Day at Work", "About Me") aligned with Mayer\'s multimedia design principles.',
      'Validated visual hierarchy and learner motivation flows in an interactive Figma prototype.',
    ],
    outcome: [
      'Delivered a 21-slide final defense deck, instructional specification, and live clickable Hi-Fi prototype accessible via `ristek.link/hifi-mochi`.',
    ],
    reflection: [
      'Studying Japanese myself through Irodori & FAST OFFER made every UX pain point personal—designing Mochi showed how pedagogical science (BKT + Can-do goals) turns pretty UI into measurable learning progress.',
    ],
    actions: [
      { label: 'OPEN HI-FI PROTOTYPE', href: 'https://ristek.link/hifi-mochi', kind: 'demo' },
    ],
    accent: 'pink',
  },
  {
    id: 'nba-biz-lab',
    index: '08',
    title: 'NBA BIZ LAB — BI & SPORTS ANALYTICS',
    subtitle: 'Self-directed Business Intelligence & Decision Science lab dissecting NBA trade economics with Python, DuckDB, and Power BI.',
    summary: 'An active learning and analytics engineering workspace bridging CSIE604271 Business Intelligence with real NBA CBA economics—starting with a causal & ROI breakdown of the Jaylen Brown ↔ Paul George trade.',
    questType: 'research-log',
    category: 'data',
    status: 'in-progress',
    year: '2026',
    versionLabel: 'SEASON 1 / LAB',
    role: ['Data Analytics', 'Business Intelligence', 'Data Modeling'],
    platform: ['Python', 'DuckDB', 'Power BI / Tableau'],
    stack: ['Python', 'Pandas', 'BeautifulSoup', 'DuckDB (SQL)', 'Star Schema', 'Power BI', 'Tableau', 'scikit-learn'],
    coverAlt: 'NBA Biz Lab business intelligence and sports analytics package artwork',
    screenshots: [
      {
        id: 'nba-framing',
        label: '01 DECISION SCIENCE + CBA FRAMING',
        caption: 'Translating unit economics, surplus value, opportunity cost, sunk cost fallacy, and NBA First/Second Apron rules into testable causal hypotheses.',
        alt: 'NBA Biz Lab business and decision science framing plate',
      },
      {
        id: 'nba-star-schema',
        label: '02 PYTHON ETL + DUCKDB STAR SCHEMA',
        caption: 'Automated Basketball-Reference scraping and cleaning compared against Power Query, modeled into Fact_GameLog and Dimension tables in DuckDB.',
        alt: 'NBA Biz Lab Star Schema and DuckDB SQL modeling plate',
      },
      {
        id: 'nba-dashboard',
        label: '03 EXECUTIVE DASHBOARD + ML STRETCH',
        caption: 'Three-page Power BI executive scorecard (Trade Balance Sheet, Role Shift, ROI & Availability Risk) leading into leak-free time-based predictive modeling.',
        alt: 'NBA Biz Lab Power BI executive dashboard roadmap plate',
      },
    ],
    overview: [
      'NBA Biz Lab is my structured self-study and portfolio analytics lab mapping university Business Intelligence foundations (Sharda, Delen, Turban) onto high-stakes NBA front-office trade decisions.',
      'Season 1 investigates the Jaylen Brown ↔ Paul George trade through surplus value, contract liquidity, availability risk, and efficiency splits rather than surface-level box-score averages.',
    ],
    problem: [
      'Many beginner data portfolios stop at pretty charts of vanity metrics without explaining the economic incentives, confounding factors, or asymmetric costs behind real decisions.',
      'Bridging Computer Science into Business & Fintech requires fluent translation between SQL/Python pipelines and executive decision frameworks.',
    ],
    contribution: [
      'Designed the 6-module curriculum, CBA ground-truth reference documentation, concept mastery tracker, and hybrid toolchain (70% Python + DuckDB SQL, 30% Power Query / Power BI / Tableau).',
      'Actively progressing through Phase 1 (Core Track: Business 101, Decision Framing, Acquisition & Cleaning, Star Schema Modeling, and Causal Governance).',
    ],
    process: [
      'Grounded every technical step in an explicit economic question—separating volume vs efficiency drivers (`USG%` vs `TS%`) and guarding against small-sample injury noise.',
      'Structured reproducibility from day one: raw scraped HTML/CSV stays immutable, cleaning transforms live in versioned Python modules, and conclusions require explicit Limitations & Caveats.',
    ],
    outcome: [
      'Active workspace in Phase 1 (Modul 0A completed on ROI & Cost Efficiency vs Effectiveness) with Season 2 (Steph Curry off-ball gravity + Computer Vision bridge) already scoped.',
    ],
    reflection: [
      'Using a domain I genuinely obsess over makes deep business theory—like liquidity, diminishing returns, and asymmetric error costs—stick permanently instead of staying abstract textbook definitions.',
    ],
    actions: [
      { label: 'ACTIVE RESEARCH LAB', kind: 'build-log' },
    ],
    accent: 'blue',
  },
  {
    id: 'rust-systems-suite',
    index: '09',
    title: 'BUILDINGSTORE + SEA CATERING (RUST)',
    subtitle: 'Full-stack Rust backends (Rocket & Actix-Web + SQLx) paired with Next.js frontends, C4 diagrams, and clean patterns.',
    summary: 'Two production-patterned web systems built with Rust backends and Next.js frontends: the BuildingStore inventory engine (Rocket + Builder/Repository patterns + C4 architecture) and COMPFEST 17 SEA Catering (Actix-Web + SQLx + Argon2).',
    questType: 'side-quest',
    category: 'software',
    status: 'completed',
    year: '2025',
    versionLabel: 'RUST + NEXT.JS',
    role: ['Backend Engineering', 'Software Architecture', 'Full-Stack Development'],
    platform: ['Web', 'Docker'],
    stack: ['Rust', 'Actix-Web', 'Rocket', 'SQLx', 'PostgreSQL', 'Argon2', 'Next.js 15', 'TypeScript', 'Docker', 'SonarQube'],
    coverSrc: buildingstoreComponent,
    coverAlt: 'BuildingStore C4 component architecture diagram',
    screenshots: [
      {
        id: 'rust-component',
        label: '01 C4 COMPONENT ARCHITECTURE',
        caption: 'Component-level architecture diagram mapping API controllers, business domain layers, repositories, and external service boundaries.',
        src: buildingstoreComponent,
        alt: 'BuildingStore C4 component diagram',
      },
      {
        id: 'rust-code-diagram',
        label: '02 CODE-LEVEL PATTERN DESIGN',
        caption: 'Builder Pattern, Repository Pattern, and isolated validation layer designed for low-latency product CRUD and maintainability.',
        src: buildingstoreCode,
        alt: 'BuildingStore code-level design diagram',
      },
      {
        id: 'rust-seacatering',
        label: '03 SEA CATERING (COMPFEST 17)',
        caption: 'Customizable healthy meal subscription platform built with Actix-Web, compile-time checked SQLx PostgreSQL queries, Argon2 password hashing, and Next.js 15.',
        alt: 'SEA Catering Actix-Web and Next.js 15 implementation plate',
      },
    ],
    overview: [
      'Combining my Advanced Programming capstone (BuildingStore) and COMPFEST 17 Software Engineering Academy technical challenge (SEA Catering), this pair represents my deep dive into strongly typed Rust web backends paired with modern React/Next.js frontends.',
      'Both systems emphasize clean separation of concerns, strict type safety across API boundaries, and real engineering artifacts—from C4 diagrams and story-point estimates to Dockerized deployment and SonarQube checks.',
    ],
    problem: [
      'Moving from quick academic CRUD scripts to reliable multi-developer services requires explicit architectural boundaries, secure authentication, and predictable query behavior.',
    ],
    contribution: [
      'Owned the Product Management module in BuildingStore (Rocket backend, `ProdukBuilder`, repository/validation layering, C4 Component & Code diagrams, and technical specification).',
      'Built the full-stack SEA Catering submission using Rust `actix-web`, `sqlx` (PostgreSQL + Tokio async), `argon2` hashing, UUID identifiers, and a responsive Next.js 15 + React 19 interface.',
    ],
    process: [
      'Modeled component and code interactions visually before implementation to align across team modules (Auth, Supplier, Sales Transactions).',
      'Applied Rust\'s ownership model and SQLx compile-time checks to eliminate whole classes of null-pointer and SQL schema mismatch bugs early.',
      'Integrated Docker builds and static code quality checks into the team repository workflow.',
    ],
    outcome: [
      'Delivered cleanly structured, container-ready Rust + Next.js applications along with formal Low-Level Technical Documents and C4 architectural diagrams.',
    ],
    reflection: [
      'Writing web backends in Rust reshaped how I write TypeScript and Python too—explicit error variants, builder patterns, and clean module seams pay dividends in every language.',
    ],
    actions: [
      { label: 'ARCHITECTURE ARCHIVE', kind: 'case-study' },
    ],
    accent: 'yellow',
  },
]
