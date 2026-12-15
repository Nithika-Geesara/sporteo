import type {
  CoachProfile,
  CoachSearchFilters,
  RankingReason,
  ScoredCoach,
} from '../types';

/**
 * Computes an explainable ranking breakdown (skill match, rating, proximity, fee)
 * so every search result transparently shows why a coach was ranked at that position.
 */
export function scoreCoach(
  coach: CoachProfile,
  filters: CoachSearchFilters,
): ScoredCoach {
  const reasons: RankingReason[] = [];

  // 1. Skill & variation relevance (max 45 pts)
  let skillScore = 25;
  let skillDetail = `Verified ${coach.sport} coach`;
  if (filters.selectedSubSkill && coach.subSkills.includes(filters.selectedSubSkill)) {
    skillScore = 45;
    skillDetail = `Direct match for ${filters.selectedSubSkill}`;
  } else if (filters.selectedSkill && coach.skills.includes(filters.selectedSkill)) {
    skillScore = 38;
    skillDetail = `Specializes in ${filters.selectedSkill}`;
  } else if (filters.sport && coach.sport === filters.sport) {
    skillScore = 32;
    skillDetail = `Active ${coach.sport} coaching roster`;
  }
  reasons.push({
    label: 'Skill Match',
    score: skillScore,
    maxScore: 45,
    detail: skillDetail,
  });

  // 2. Verified player rating (max 30 pts)
  const ratingScore = Math.round((coach.rating / 5) * 30);
  reasons.push({
    label: 'Rating',
    score: ratingScore,
    maxScore: 30,
    detail: `${coach.rating.toFixed(1)}/5 across ${coach.reviewCount} reviews`,
  });

  // 3. Proximity & availability (max 25 pts)
  const distancePts = Math.max(4, Math.round(15 - coach.distanceKm));
  const availPts =
    filters.availability === 'any' || coach.availability.includes(filters.availability)
      ? 10
      : 3;
  const proximityScore = Math.min(25, distancePts + availPts);
  reasons.push({
    label: 'Proximity',
    score: proximityScore,
    maxScore: 25,
    detail: `${coach.location} (${coach.distanceKm.toFixed(1)} km away)`,
  });

  const matchScore = reasons.reduce((acc, r) => acc + r.score, 0);

  return {
    ...coach,
    matchScore,
    rankingReasons: reasons,
  };
}

export function filterAndRankCoaches(
  coaches: CoachProfile[],
  filters: CoachSearchFilters,
): ScoredCoach[] {
  const q = filters.searchQuery.trim().toLowerCase();

  const filtered = coaches.filter((coach) => {
    if (filters.sport && coach.sport !== filters.sport) return false;
    if (filters.selectedSkill && !coach.skills.includes(filters.selectedSkill)) {
      return false;
    }
    if (
      filters.selectedSubSkill &&
      !coach.subSkills.includes(filters.selectedSubSkill)
    ) {
      return false;
    }
    if (filters.maxFeeLkr !== null && coach.hourlyFeeLkr > filters.maxFeeLkr) {
      return false;
    }
    if (
      filters.location &&
      filters.location !== 'All Locations' &&
      coach.location !== filters.location
    ) {
      return false;
    }
    if (
      filters.availability !== 'any' &&
      !coach.availability.includes(filters.availability)
    ) {
      return false;
    }
    if (q) {
      const haystack = [
        coach.name,
        coach.sport,
        coach.headline,
        coach.location,
        ...coach.skills,
        ...coach.subSkills,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const scored = filtered.map((c) => scoreCoach(c, filters));

  scored.sort((a, b) => {
    switch (filters.sortBy) {
      case 'best_match':
        return b.matchScore - a.matchScore || b.rating - a.rating;
      case 'lowest_fee':
        return a.hourlyFeeLkr - b.hourlyFeeLkr || b.rating - a.rating;
      case 'nearest':
        return a.distanceKm - b.distanceKm || b.rating - a.rating;
      case 'highest_rated':
      default:
        return b.rating - a.rating || b.matchScore - a.matchScore;
    }
  });

  return scored;
}
