import coachProfileImage from "../assets/coach-profile.png";
import { ALL_SPORTS_FILTER } from "../constants/sports";
import type { Coach, CoachQueryParams, CoachSortOption } from "../types/coach";

const SAVED_COACHES_STORAGE_KEY = "sporteo_saved_coaches";

/**
 * Temporary mock coach directory used until the AWS AppSync + DynamoDB
 * CoachProfiles API is implemented.
 */
const MOCK_COACHES: Coach[] = [
  {
    id: "coach-1",
    name: "Nimal Perera",
    sport: "Cricket",
    matchPercentage: 94,
    rating: 4.9,
    location: "Kadawatha, Sri Lanka",
    distanceKm: 4.2,
    experience: 8,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Former provincial cricketer specializing in spin bowling mechanics, match awareness, and youth player development.",
    specialties: ["Spin Bowling", "Match Strategy", "Youth Coaching"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-2",
    name: "V. Sandamal",
    sport: "Cricket",
    matchPercentage: 91,
    rating: 4.8,
    location: "Gampaha, Sri Lanka",
    distanceKm: 8.5,
    experience: 6,
    sessionPackages: [
      { durationMinutes: 60, price: 2000, currency: "LKR" },
      { durationMinutes: 90, price: 3000, currency: "LKR" },
      { durationMinutes: 120, price: 4000, currency: "LKR" },
    ],
    verified: true,
    bio: "Certified batting coach focused on technique refinement, power-hitting drills, and structured net sessions.",
    specialties: ["Batting Technique", "Net Drills", "Shot Selection"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-3",
    name: "Sunil Perera",
    sport: "Cricket",
    matchPercentage: 89,
    rating: 4.7,
    location: "Kiribathgoda, Sri Lanka",
    distanceKm: 3.1,
    experience: 10,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
    ],
    verified: true,
    bio: "Senior fast-bowling and fielding coach with a decade of school and club cricket mentoring experience.",
    specialties: ["Fast Bowling", "Fielding", "Conditioning"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-4",
    name: "Tehan Perera",
    sport: "Football",
    matchPercentage: 86,
    rating: 4.8,
    location: "Kadawatha, Sri Lanka",
    distanceKm: 4.8,
    experience: 5,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Dynamic football trainer covering ball control, positional play, and small-sided tactical games.",
    specialties: ["Ball Control", "Passing Drills", "Agility"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-5",
    name: "Shihan A.",
    sport: "Cricket",
    matchPercentage: 84,
    rating: 4.9,
    location: "Ragama, Sri Lanka",
    distanceKm: 6.4,
    experience: 7,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Wicketkeeping and fielding specialist helping players build faster reflexes and safer glovework.",
    specialties: ["Wicketkeeping", "Reflex Training", "Slip Fielding"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-6",
    name: "Dasun Fernando",
    sport: "Rugby",
    matchPercentage: 82,
    rating: 4.6,
    location: "Colombo, Sri Lanka",
    distanceKm: 13.7,
    experience: 9,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Club-level rugby coach emphasizing safe tackling technique, breakdown work, and game endurance.",
    specialties: ["Tackle Technique", "Backline Play", "Strength & Stamina"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-7",
    name: "Jagath Jay",
    sport: "Badminton",
    matchPercentage: 80,
    rating: 4.8,
    location: "Gampaha, Sri Lanka",
    distanceKm: 9.0,
    experience: 4,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Badminton coach focused on court footwork, smash accuracy, and singles rally consistency.",
    specialties: ["Footwork", "Smash Power", "Singles Tactics"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-8",
    name: "Roshan F.",
    sport: "Cricket",
    matchPercentage: 78,
    rating: 4.7,
    location: "Kadawatha, Sri Lanka",
    distanceKm: 5.0,
    experience: 6,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "All-rounder coach supporting beginners and intermediate players in balanced batting and bowling routines.",
    specialties: ["All-Round Skills", "Beginner Friendly", "Fitness"],
    imageUrl: coachProfileImage,
  },
  {
    id: "coach-9",
    name: "Kasun Dhananjaya",
    sport: "Football",
    matchPercentage: 88,
    rating: 4.9,
    location: "Colombo, Sri Lanka",
    distanceKm: 14.2,
    experience: 11,
    sessionPackages: [
      { durationMinutes: 60, price: 3000, currency: "LKR" },
      { durationMinutes: 90, price: 4000, currency: "LKR" },
      { durationMinutes: 120, price: 5500, currency: "LKR" },
      { durationMinutes: 180, price: 8000, currency: "LKR" },
    ],
    verified: true,
    bio: "Experienced midfield and tactical coach preparing school and club squads for competitive tournaments.",
    specialties: ["Tactical Play", "Midfield Positioning", "Match Prep"],
    imageUrl: coachProfileImage,
  },
];

function sortCoaches(coaches: Coach[], sortBy: CoachSortOption): Coach[] {
  const sorted = [...coaches];

  switch (sortBy) {
    case "near":
      return sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    case "match":
      return sorted.sort((a, b) => b.matchPercentage - a.matchPercentage);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
}

/**
 * Filter and sort coaches based on player search criteria.
 * Returns a copy so callers never mutate the underlying dataset.
 */
export async function getCoaches(
  params: CoachQueryParams = {},
): Promise<Coach[]> {
  const {
    searchTerm = "",
    sport = ALL_SPORTS_FILTER,
    sortBy = "match",
  } = params;

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filtered = MOCK_COACHES.filter((coach) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      coach.name.toLowerCase().includes(normalizedQuery) ||
      coach.sport.toLowerCase().includes(normalizedQuery) ||
      coach.location.toLowerCase().includes(normalizedQuery);

    const matchesSport =
      sport === ALL_SPORTS_FILTER || coach.sport === sport;

    return matchesSearch && matchesSport;
  });

  return sortCoaches(filtered, sortBy);
}

/**
 * Return the top recommended coaches ranked by match percentage.
 */
export async function getRecommendedCoaches(limit = 3): Promise<Coach[]> {
  const ranked = sortCoaches(MOCK_COACHES, "match");
  return ranked.slice(0, limit);
}

/**
 * Look up a single coach by ID.
 */
export async function getCoachById(coachId: string): Promise<Coach | null> {
  return MOCK_COACHES.find((coach) => coach.id === coachId) ?? null;
}

/**
 * Return full coach records for all currently saved coach IDs.
 */
export async function getSavedCoaches(): Promise<Coach[]> {
  const savedIds = getSavedCoachIds();
  if (savedIds.length === 0) return [];

  return MOCK_COACHES.filter((coach) => savedIds.includes(coach.id));
}

/**
 * Read bookmarked coach IDs from localStorage (mock persistence).
 */
export function getSavedCoachIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_COACHES_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

/**
 * Toggle a coach bookmark and persist the updated list to localStorage.
 */
export function toggleSavedCoach(coachId: string): string[] {
  const current = getSavedCoachIds();
  const updated = current.includes(coachId)
    ? current.filter((id) => id !== coachId)
    : [...current, coachId];

  try {
    window.localStorage.setItem(
      SAVED_COACHES_STORAGE_KEY,
      JSON.stringify(updated),
    );
  } catch {
    // Ignore storage write errors (e.g., private browsing quota limits).
  }

  return updated;
}
