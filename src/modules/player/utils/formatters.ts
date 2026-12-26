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
