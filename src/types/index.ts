export type UserRole = 'creator' | 'investor';

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  website?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  bio?: string;
  role?: UserRole;
  skills: string[];
  interests: string[];
  socialLinks: SocialLinks;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatorProfile extends UserProfile {
  role: 'creator';
  portfolio?: string;
  fundingNeeds?: string;
}

export interface InvestorProfile extends UserProfile {
  role: 'investor';
  investmentInterests?: string;
  portfolioCompanies?: string[];
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface SearchFilters {
  role?: UserRole | 'all';
  skills?: string[];
  interests?: string[];
  query?: string;
}
