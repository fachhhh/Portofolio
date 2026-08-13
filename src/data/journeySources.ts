import type { JourneySource, JourneySourcePriorityRule } from '../types/journey'

export const journeySourcePriorityRules: JourneySourcePriorityRule[] = [
  {
    rank: 1,
    sourceType: 'user-confirmed',
    label: 'DIRECT USER CONFIRMATION',
    rule: 'Explicit confirmation in the current project context overrides every uploaded document.',
  },
  {
    rank: 2,
    sourceType: 'profile',
    label: 'LATEST LINKEDIN / PROFILE EXPORT',
    rule: 'The latest profile export is the primary chronology source when direct confirmation is absent.',
  },
  {
    rank: 3,
    sourceType: 'resume',
    label: 'RESUME CONTRIBUTION NOTES',
    rule: 'Resume material may support responsibilities and impact notes but cannot override newer chronology.',
  },
  {
    rank: 4,
    sourceType: 'portfolio',
    label: 'ORGANIZATION DESIGN PORTFOLIO',
    rule: 'Portfolio pages identify candidate artifacts without supplying unconfirmed roles or dates.',
  },
  {
    rank: 5,
    sourceType: 'placeholder',
    label: 'REPLACEMENT-READY PLACEHOLDERS',
    rule: 'Placeholders remain explicit when higher-priority sources do not provide enough information.',
  },
]

export const journeySources: JourneySource[] = [
  {
    id: 'user-confirmed-current-context',
    label: 'User-confirmed current context',
    sourceType: 'user-confirmed',
    priority: 1,
    description: 'Direct confirmations supplied for the current portfolio and Phase 5A chronology.',
    notes: [
      'BETIS Fasilkom UI VPIC of Visual Design ended in April 2026.',
      'The current identity is DATA, SYSTEMS + INTERFACES.',
      'Current interests include data, software systems, UI/UX, machine learning, computer vision, fintech, internships, and collaboration.',
      'Future study, employment, and business plans are possible directions, not completed facts.',
    ],
  },
  {
    id: 'linkedin-profile-latest',
    label: 'Latest LinkedIn / Profile chronology',
    sourceType: 'profile',
    priority: 2,
    fileName: 'Profile.pdf',
    description: 'Latest chronology source for education and organizational experience.',
  },
  {
    id: 'visual-designer-resume',
    label: 'Visual designer resume',
    sourceType: 'resume',
    priority: 3,
    fileName: 'Purple and White Clean and Professional Resume.pdf',
    description: 'Supporting source for responsibilities, team leadership, outputs, collaboration, and selected impact statements.',
    notes: ['Contribution claims require public-copy review before publication.'],
  },
  {
    id: 'organization-design-portfolio',
    label: 'Organization design portfolio',
    sourceType: 'portfolio',
    priority: 4,
    fileName: 'porto(1).pdf',
    description: 'Visual archive source for organizational design work and candidate artifacts.',
    pageReferences: [3, 4, 5, 6, 7, 8, 9],
    notes: [
      'Page 3 is editorial reference only.',
      'Pages 4-8 are artifact candidates awaiting export.',
      'Page 9 is editorial reference only and does not establish a future destination.',
    ],
  },
  {
    id: 'replacement-ready-placeholders',
    label: 'Replacement-ready placeholders',
    sourceType: 'placeholder',
    priority: 5,
    description: 'Explicit temporary copy for narrative gaps that cannot be filled from supplied sources.',
  },
]
