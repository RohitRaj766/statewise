export const APP_NAME = 'StateWise';
export const APP_DESCRIPTION =
  'Comprehensive Indian States & Districts Analytics Platform';
export const APP_VERSION = '1.0.0';

export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/signin',
  SIGN_UP: '/signup',
  DASHBOARD: '/dashboard',
} as const;

export const LOCAL_STORAGE_KEYS = {
  USER: 'statewise_user',
  AUTH_TOKEN: 'statewise_token',
  THEME: 'statewise_theme',
} as const;

export const QUERY_KEYS = {
  STATES: ['states'] as const,
  STATE_BY_ID: (id: number) => ['states', id] as const,
} as const;

export const PAGE_SIZES = [10, 20, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 10;

export const ANIMATION_DURATION = {
  FAST: 0.15,
  NORMAL: 0.3,
  SLOW: 0.5,
} as const;

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Stats', href: '#stats' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com', icon: 'GitFork' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'AtSign' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'Briefcase' },
] as const;

export const FEATURES = [
  {
    icon: 'MapPin',
    title: 'State Coverage',
    description:
      'Complete data for all 28 states and 8 union territories of India with real-time updates.',
    color: 'blue',
  },
  {
    icon: 'Building2',
    title: 'District Analytics',
    description:
      'Detailed district-level insights with comprehensive demographic and administrative data.',
    color: 'purple',
  },
  {
    icon: 'BarChart3',
    title: 'Interactive Dashboard',
    description:
      'Professional analytics dashboard with sortable tables, search, and pagination.',
    color: 'green',
  },
  {
    icon: 'Search',
    title: 'Global Search',
    description:
      'Lightning-fast search across all states and districts with instant results.',
    color: 'orange',
  },
  {
    icon: 'Shield',
    title: 'Secure Auth',
    description:
      'Enterprise-grade authentication with session persistence and protected routes.',
    color: 'red',
  },
  {
    icon: 'Zap',
    title: 'Real-time Data',
    description:
      'Powered by TanStack Query with intelligent caching, retry logic, and background refetching.',
    color: 'yellow',
  },
] as const;

export const STATS = [
  { label: 'States & UTs', value: '36', suffix: '' },
  { label: 'Total Districts', value: '766', suffix: '+' },
  { label: 'Data Points', value: '10K', suffix: '+' },
  { label: 'Uptime', value: '99.9', suffix: '%' },
] as const;

export const TIMELINE = [
  {
    year: '2022',
    title: 'Project Launch',
    description: 'StateWise platform conceptualized and initial data pipeline built.',
  },
  {
    year: '2023',
    title: 'API Integration',
    description: 'Real-time Indian government data API integrated with intelligent caching.',
  },
  {
    year: '2024',
    title: 'Dashboard 2.0',
    description: 'Complete UI overhaul with analytics dashboard, dark mode, and mobile support.',
  },
  {
    year: '2025',
    title: 'Enterprise Ready',
    description: 'Scalable architecture deployed to production serving thousands of users.',
  },
] as const;
