// ─── API Types ───────────────────────────────────────────────────────────────

export interface State {
  id: number;
  name: string;
  districts: District[];
}

export interface District {
  id: number;
  name: string;
}

export interface StateWithCount {
  id: number;
  name: string;
  iso2: string;
  latitude: string;
  longitude: string;
  timezone: string;
  districtCount: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// ─── Auth Types ───────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface SignInCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignUpCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// ─── Dashboard Types ──────────────────────────────────────────────────────────

export interface StatsCard {
  id: string;
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'red';
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState {
  column: string | null;
  direction: SortDirection;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

// ─── Component Types ─────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  color: string;
}

export type ToastVariant = 'default' | 'success' | 'error' | 'warning';

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration?: number;
}
