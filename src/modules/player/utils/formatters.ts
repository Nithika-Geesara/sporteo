import type { SessionDuration, SessionPackage } from "../types/coach";

/**
 * Format a numeric value as Sri Lankan Rupees (e.g., "LKR 2,500").
 */
export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

/**
 * Derive uppercase initials from a full name (up to 2 characters).
 */
export function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

/**
 * Format a supported session duration in minutes to a readable label.
 * Example: 60 -> "1 Hour", 90 -> "1.5 Hours", 120 -> "2 Hours", 180 -> "3 Hours".
 */
export function formatDuration(durationMinutes: SessionDuration): string {
  const hours = durationMinutes / 60;
  return `${hours} ${durationMinutes === 60 ? "Hour" : "Hours"}`;
}

/**
 * Return the lowest-priced available session package for a coach, if any.
 */
export function getStartingPackage(
  sessionPackages: SessionPackage[],
): SessionPackage | null {
  if (sessionPackages.length === 0) return null;

  return sessionPackages.reduce((lowest, current) =>
    current.price < lowest.price ? current : lowest,
  );
}

/**
 * Look up an exact package from a coach's fixed session packages.
 */
export function findSessionPackage(
  sessionPackages: SessionPackage[],
  durationMinutes: SessionDuration,
): SessionPackage | null {
  return (
    sessionPackages.find((pkg) => pkg.durationMinutes === durationMinutes) ??
    null
  );
}

/**
 * Convert 24-hour "HH:mm" time string to 12-hour display format (e.g., "09:00 AM").
 */
export function formatTime12Hour(time24: string): string {
  const [rawHours, rawMinutes] = time24.split(":").map(Number);
  if (Number.isNaN(rawHours) || Number.isNaN(rawMinutes)) return time24;

  const period = rawHours >= 12 ? "PM" : "AM";
  const hours12 = rawHours % 12 === 0 ? 12 : rawHours % 12;
  const paddedHours = String(hours12).padStart(2, "0");
  const paddedMinutes = String(rawMinutes).padStart(2, "0");

  return `${paddedHours}:${paddedMinutes} ${period}`;
}

/**
 * Add duration minutes to a 24-hour "HH:mm" start time and return "HH:mm".
 */
export function calculateEndTime(
  startTime: string,
  durationMinutes: number,
): string {
  const [hours, minutes] = startTime.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return startTime;

  const totalMinutes = hours * 60 + minutes + durationMinutes;
  const endHours = Math.floor(totalMinutes / 60) % 24;
  const endMinutes = totalMinutes % 60;

  return `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}`;
}

/**
 * Format an ISO date string ("YYYY-MM-DD") for readable UI display.
 */
export function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;

  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format a Date object into local "YYYY-MM-DD" without UTC offset drift.
 */
export function toISODateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
