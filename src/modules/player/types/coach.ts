
import type { SportFilterValue, SportName } from "../constants/sports";

export type SessionDuration = 60 | 90 | 120 | 180;

export interface SessionPackage {
  durationMinutes: SessionDuration;
  price: number;
  currency: "LKR";
}

export interface Coach {
  id: string;
  name: string;
  sport: SportName;
  matchPercentage: number;
  rating: number;
  location: string;
  distanceKm: number;
  experience: number;
  sessionPackages: SessionPackage[];
  verified: boolean;
  bio: string;
  specialties: string[];
  imageUrl?: string;
}

export type CoachSortOption = "near" | "match" | "rating" | "name";

export interface CoachQueryParams {
  searchTerm?: string;
  sport?: SportFilterValue;
  sortBy?: CoachSortOption;
}
