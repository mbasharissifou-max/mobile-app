// src/types/index.ts
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
}

// FeaturedProperties distance calc: GET /users/me already returns this
// nested object for military_family users (backend: UsersService.findOne
// loads the `militaryProfile` relation) — it just wasn't declared here
// yet, so callers had no typed way to read it.
export interface MilitaryProfileSummary {
  currentLatitude: number;
  currentLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  movingDate: string;
  currentCity?: string;
  destinationCity?: string;
  destinationInstallationId?: string | null;
  currentInstallationId?: string | null;
  destinationZip?: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'military_family' | 'landlord' | 'service_provider' | null;
  avatarUrl?: string;
  dutyStation?: string;
  pcsStatus?: string;
  reportDate?: string;
  profileCompletedAt?: string | null;
  /** Present only for role === 'military_family'. */
  militaryProfile?: MilitaryProfileSummary;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}