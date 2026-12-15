export type SportCategory = 'Cricket' | 'Rugby' | 'Badminton' | 'Swimming';

export type SessionFormat = 'Individual' | 'Group';

export type SortOption = 'highest_rated' | 'best_match' | 'lowest_fee' | 'nearest';

export type AvailabilityFilter = 'any' | 'today' | 'weekends' | 'evenings';

export interface RankingReason {
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface CoachProfile {
  id: string;
  name: string;
  sport: SportCategory;
  skills: string[];
  subSkills: string[];
  headline: string;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  sessionDuration: string;
  sessionFormat: SessionFormat;
  hourlyFeeLkr: number;
  location: string;
  distanceKm: number;
  availability: ('today' | 'weekends' | 'evenings')[];
  avatarUrl: string;
  verifiedNic: boolean;
  certifications: string[];
  bio: string;
  nextAvailableSlot: string;
}

export interface ScoredCoach extends CoachProfile {
  matchScore: number;
  rankingReasons: RankingReason[];
}

export interface CoachSearchFilters {
  sport: SportCategory | '';
  selectedSkill: string;
  selectedSubSkill: string;
  searchQuery: string;
  maxFeeLkr: number | null;
  location: string;
  availability: AvailabilityFilter;
  sortBy: SortOption;
}

export interface RagMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
  sources?: string[];
  outOfScope?: boolean;
  feedback?: 'up' | 'down' | null;
}

export type AlertModule = 'M1' | 'M2' | 'M3' | 'M4' | 'M5';

export interface CrossModuleAlert {
  id: string;
  module: AlertModule;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRoute?: string;
}
