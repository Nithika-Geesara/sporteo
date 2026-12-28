/**
 * Core sports supported by Sporteo.
 * Add new sports here to make them available across filters and profiles
 * without changing component structure.
 */
export const SUPPORTED_SPORTS = [
  "Cricket",
  "Rugby",
  "Football",
  "Badminton",
] as const;

export type SportName = (typeof SUPPORTED_SPORTS)[number];

export const ALL_SPORTS_FILTER = "All Sports" as const;

export const SPORT_FILTER_OPTIONS = [
  ALL_SPORTS_FILTER,
  ...SUPPORTED_SPORTS,
] as const;

export type SportFilterValue = (typeof SPORT_FILTER_OPTIONS)[number];
