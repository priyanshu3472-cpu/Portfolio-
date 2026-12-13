export type ThemeMode = 'cream' | 'sage';
export type JourneyFilter = 'all' | 'experience' | 'education' | 'certification';
export type DoorRoomId = 'web-developer' | 'arcade-games' | 'flp-work' | 'creator-hub';

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  status: string;
  doorIds: DoorRoomId[];
  summary: string;
  details: string[];
  tools: string[];
  liveUrl?: string;
}

export interface DoorRoom {
  id: DoorRoomId;
  number: string;
  shortLabel: string;
  title: string;
  plaqueLines: [string, string];
  subtitle: string;
  roomDescription: string;
  doorColor: string;
  doorGradient: string;
  accentColor: string;
}

export interface HeroRole {
  id: string;
  label: string;
  note: string;
}

export interface JourneyItem {
  id: string;
  kind: Exclude<JourneyFilter, 'all'>;
  kindLabel: string;
  year: string;
  period: string;
  title: string;
  organization: string;
  locationOrMeta?: string;
  points: string[];
}

export interface CapabilityGroup {
  label: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  certificateCode: string;
  imageUrl: string;
  downloadFilename: string;
}

export const SENPAI_PROFILE = {
  handle: 'senpai',
  fullName: 'Priyanshu Kumar',
  kicker: 'BCA Student · Sales · Digital & Web',
  greeting: 'Say hello to senpai.',
  bio: 'BCA first-year student at TPS College, Patna with hands-on sales experience, customer communication, product presentation, and social media page handling. Building lightweight web experiences and open to internships in sales, business development, customer support, and digital operations.',
  email: 'priyanshu3472@gmail.com',
  phone: '+91 97716 41147',
  location: 'Patna, India',
  instagramUrl: 'https://www.instagram.com/keel_down_kidz?evlk=NXZsNzJ1dWp5Z3B4',
  resumeUrl: '/assets/aistudio/Priyanshu_Resume_Reference_Matched_5488eab1.pdf',
  portraitUrl: '/assets/aistudio/20260303234730597_ca52dbeb.jpg',
  logoUrl: '/assets/aistudio/file_00000000f95c82119a75555876ce2942_1f3b8f0e.png',
} as const;

export const HERO_ROLES: HeroRole[] = [
  {
    id: 'web-developer',
    label: 'Web Developer',
    note: 'Interactive 3D worlds, playable web games & personal sites',
  },
  {
    id: 'ui-ux-designer',
    label: 'UI/UX Designer',
    note: 'UI/UX design, clean interfaces & front-end dev',
  },
  {
    id: 'creator-ops',
    label: 'Creator Strategist',
    note: 'Social media page handling, Linktree commerce & brand deals',
  },
  {
    id: 'flp-sales',
    label: 'FLP & Sales Work',
    note: 'Field outreach, product pitching & customer communication',
  },
];

export const DOOR_ROOMS: DoorRoom[] = [
  {
    id: 'web-developer',
    number: '01',
    shortLabel: 'Web / App',
    title: 'Web / App Developer',
    plaqueLines: ['WEB / APP', 'DEVELOPER'],
    subtitle: 'END TO END, FROM SKETCH TO LIVE SITE & APP',
    roomDescription:
      'Interactive web worlds, playable browser games, and responsive web apps built end to end—including Suhaima’s 3D Birthday Surprise Island and the live Flaywird game on Vercel.',
    doorColor: '#1E2D4F',
    doorGradient: 'linear-gradient(160deg, #273A63 0%, #1C2A49 52%, #131E36 100%)',
    accentColor: '#3B6CB7',
  },
  {
    id: 'arcade-games',
    number: '02',
    shortLabel: 'Games',
    title: 'Web Games',
    plaqueLines: ['ARCADE', 'GAMES'],
    subtitle: 'TAP-TO-FLY PLAYABLE BUILDS ON VERCEL',
    roomDescription:
      'Fast tap-to-fly browser arcade builds with playable chibi dragon heroes, unlockable skins, level progression, and live scoreboards.',
    doorColor: '#482B3F',
    doorGradient: 'linear-gradient(160deg, #5A3650 0%, #45283C 52%, #311B2B 100%)',
    accentColor: '#A8557A',
  },
  {
    id: 'flp-work',
    number: '03',
    shortLabel: 'FLP Work',
    title: 'FLP Work',
    plaqueLines: ['FLP', 'WORK'],
    subtitle: 'FIELD SALES, PITCHING & CUSTOMER COMMUNICATION',
    roomDescription:
      'Hands-on sales and field communication experience with Forever Living Products (FLP)—presenting product benefits clearly, handling questions, and building lasting customer trust.',
    doorColor: '#6D7D69',
    doorGradient: 'linear-gradient(160deg, #7E8E7A 0%, #687864 52%, #505E4D 100%)',
    accentColor: '#6D7D69',
  },
  {
    id: 'creator-hub',
    number: '04',
    shortLabel: 'Creator',
    title: 'Creator & Bio Hub',
    plaqueLines: ['CREATOR', 'OPS'],
    subtitle: 'PAGE HANDLING, LINKTREE COMMERCE & BRAND DEALS',
    roomDescription:
      'Managing creator social presence, organizing shoppable Linktree hubs, and preparing brand-ready video portfolios and collaboration pitches.',
    doorColor: '#A45324',
    doorGradient: 'linear-gradient(160deg, #BA622E 0%, #9E4D20 52%, #7D3B16 100%)',
    accentColor: '#C26735',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'birthday-surprise',
    number: '01',
    title: 'Birthday Surprise Island',
    categoryLabel: 'Interactive 3D Web',
    status: 'Live · 3D',
    doorIds: ['web-developer'],
    summary:
      'Shareable 3D pastel birthday island for Suhaima—with 8 explorable stops, an ocean-side dance floor, customizable castle hall, flying pink dragon, and sky lanterns.',
    details: [
      'Upgraded into an interactive 3D pastel world with 8 discoverable stops: Floating Letter, Flying Pink Dragon, Castle & Customizable Hall, Bunny Tea Picnic with Cat, Rose Hill, Lakeside Pier, and Ocean Dance.',
      'Added interactive moments including the Ocean Dance floor, releasable sky lanterns, kawaii keepsake cards, switchable sky moods, and a birthday lullaby.',
      'Built a Customize & Share flow so anyone can personalize the 3D birthday surprise and generate their own shareable link.',
    ],
    tools: ['Interactive 3D Web', 'Ocean Dance & Lanterns', 'Customizable Castle Hall', 'Customize & Share'],
    liveUrl: 'https://suhaima-birthday-surprise.ai.studio',
  },
  {
    id: 'creator-bio-hub',
    number: '02',
    title: 'Creator Portfolio & Bio Hub',
    categoryLabel: 'Digital & Commerce',
    status: 'Active',
    doorIds: ['creator-hub'],
    summary:
      'Unified bio hub combining a brand-ready video portfolio with shoppable product links for a growing creator.',
    details: [
      'Collaborated with a high-reach creator looking to attract brand deals and built a focused portfolio featuring 2–4 showcase videos.',
      'Integrated a Linktree bio hub with curated product links so viewers could easily tap the bio and shop items they liked.',
      'Turned one bio link into a dual-purpose destination—helping audiences discover products while giving brands instant access to the creator’s portfolio.',
    ],
    tools: ['Creator Portfolio', 'Linktree Bio Hub', 'Brand Outreach', 'Product Curation'],
  },
  {
    id: 'flaywird-game',
    number: '03',
    title: 'Flaywird',
    categoryLabel: 'Web Game',
    status: 'Live · Playable',
    doorIds: ['web-developer', 'arcade-games'],
    summary:
      'Live tap-to-fly arcade game (Dragon Flap) with playable chibi dragon heroes, 18 skins, level progression, and a leaderboard.',
    details: [
      'Shipped live on Vercel as Dragon Flap—a fast-paced tap-to-fly arcade web game supporting tap, click, Space, Up Arrow, and pause controls.',
      'Features selectable Girl and Boy chibi dragon heroes along with 18 unlockable skins (starting with Classic Ember).',
      'Tracks best scores, highest levels, audio toggle, and leaderboard rankings for instant browser replays.',
    ],
    tools: ['Web Game', '18 Skins & Heroes', 'Leaderboard & Levels', 'Vercel'],
    liveUrl: 'https://falpy-bird-arced.vercel.app',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'exp-creator',
    kind: 'experience',
    kindLabel: 'Experience',
    year: '2026',
    period: 'Current',
    title: 'Social Media Page Handling',
    organization: 'Individual Creator',
    locationOrMeta: 'Digital & Content Operations',
    points: [
      "Manage an individual creator's social media page and maintain regular activity.",
      'Organize shopping links via Linktree and handle product-related page updates.',
      'Explore reselling opportunities and prepare brand-outreach, collaboration ideas, and promotional reel concepts.',
    ],
  },
  {
    id: 'exp-flp',
    kind: 'experience',
    kindLabel: 'Experience',
    year: '2026',
    period: 'Internship',
    title: 'Sales Experience',
    organization: 'Forever Living Products (FLP)',
    locationOrMeta: 'Sales & Customer Communication',
    points: [
      'Worked on sales activities and communicated clear product information to prospective customers.',
      'Practiced product pitching, explaining benefits, and answering customer questions.',
      'Built practical skills in persuasion, follow-ups, and long-term customer relationship building.',
    ],
  },
  {
    id: 'edu-bca',
    kind: 'education',
    kindLabel: 'Education',
    year: '2026',
    period: 'First Year',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'TPS College, Patna',
    locationOrMeta: 'Computer Science',
    points: [
      'Pursuing undergraduate studies in computer applications, web fundamentals, and software concepts.',
    ],
  },
  {
    id: 'edu-12',
    kind: 'education',
    kindLabel: 'Education',
    year: '2026',
    period: '2026',
    title: 'Class XII — Physics, Chemistry & Mathematics (PCM)',
    organization: 'Higher Secondary Education',
    points: ['Completed senior secondary schooling in the PCM stream.'],
  },
  {
    id: 'cert-fe',
    kind: 'certification',
    kindLabel: 'Certification',
    year: '2025',
    period: '15 Dec 2025',
    title: 'Introduction to Front End Development',
    organization: 'Simplilearn',
    points: ['Foundational web structure, HTML, and front-end development principles.'],
  },
  {
    id: 'cert-ai',
    kind: 'certification',
    kindLabel: 'Certification',
    year: '2025',
    period: '10 Dec 2025',
    title: 'Introduction to Artificial Intelligence',
    organization: 'Simplilearn',
    points: ['Core AI concepts and practical modern AI workflow fundamentals.'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    label: 'Technical & Digital',
    items: [
      'HTML',
      'Basic Front-End Concepts',
      'AI-Assisted Website Prototyping',
      'Linktree Setup',
      'Social Media Page Handling',
    ],
  },
  {
    label: 'Sales & Communication',
    items: [
      'Communication',
      'Sales Pitching',
      'Customer Engagement',
      'Product Presentation',
      'Persuasion',
      'Page Management',
      'Brand Outreach',
      'Coordination',
    ],
  },
  {
    label: 'Strengths & Languages',
    items: [
      'Quick Learner',
      'Adaptability',
      'Initiative',
      'Relationship Building',
      'English',
      'Hindi',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-frontend',
    title: 'Introduction to Front End Development',
    issuer: 'Simplilearn SkillUp',
    issuedDate: '15 Dec 2025',
    certificateCode: '9589051',
    imageUrl: '/assets/certificates/frontend-development-certificate.jpg',
    downloadFilename: 'Priyanshu_Kumar_Front_End_Development_Certificate.jpg',
  },
  {
    id: 'cert-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Simplilearn SkillUp',
    issuedDate: '10 Dec 2025',
    certificateCode: '9564811',
    imageUrl: '/assets/certificates/artificial-intelligence-certificate.jpg',
    downloadFilename: 'Priyanshu_Kumar_Artificial_Intelligence_Certificate.jpg',
  },
];

export const PULL_CORD_TRIGGER_PX = 34;

export function extractInstagramHandle(url: string): string {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment ? `@${segment}` : '@instagram';
  } catch {
    return '@instagram';
  }
}

export function sanitizeExternalUrl(url: string | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;

  // Allow safe root-relative asset/page paths (reject protocol-relative "//")
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function getDoorRoomById(doorId: DoorRoomId): DoorRoom {
  return DOOR_ROOMS.find((room) => room.id === doorId) ?? DOOR_ROOMS[0];
}

export function getProjectsForDoor(
  projects: PortfolioProject[],
  doorId: DoorRoomId
): PortfolioProject[] {
  return projects.filter((project) => project.doorIds.includes(doorId));
}

export function getClosestDoorIndex(
  scrollLeft: number,
  itemStride: number,
  totalDoors = DOOR_ROOMS.length
): number {
  if (totalDoors <= 0 || itemStride <= 0) return 0;
  const raw = Math.round(scrollLeft / itemStride);
  return Math.max(0, Math.min(totalDoors - 1, raw));
}

export function getNextRoleIndex(currentIndex: number, totalRoles = HERO_ROLES.length): number {
  if (totalRoles <= 0) return 0;
  return (currentIndex + 1) % totalRoles;
}

export function shouldTriggerCordToggle(pullOffsetY: number, threshold = PULL_CORD_TRIGGER_PX): boolean {
  return pullOffsetY >= threshold;
}

export function filterJourneyItems(
  items: JourneyItem[],
  filter: JourneyFilter
): JourneyItem[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.kind === filter);
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'sage' ? 'cream' : 'sage';
}

export function formatLocalClock(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(date);
    return formatted.replace(' ', '').toLowerCase();
  } catch {
    return '9:13pm';
  }
}

export function readStoredTheme(storageKey = 'senpai_theme_v3'): ThemeMode {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return 'cream';
    }
    const stored = window.localStorage.getItem(storageKey);
    return stored === 'sage' ? 'sage' : 'cream';
  } catch {
    return 'cream';
  }
}

export function writeStoredTheme(theme: ThemeMode, storageKey = 'senpai_theme_v3'): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Ignore storage restriction errors silently.
  }
}
