import type { SportFilterValue, SportName } from "../constants/sports";

export interface Coach {
  id: string;
  name: string;
  sport: SportName;
  matchPercentage: number;
  rating: number;
  location: string;
  distanceKm: number;
  experience: number;
  sessionFee: number;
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
