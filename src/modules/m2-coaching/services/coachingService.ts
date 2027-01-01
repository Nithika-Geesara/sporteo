import type { AgeBracket } from '../types/coaching';

/**
 * Clean service boundary for AWS Amplify Gen 2 integration.
 * Once the team commits the shared M1–M5 models in `amplify/data/resource.ts`
 * and deploys `amplify/functions/m2-course-enroll/`, swap these local helpers
 * for `generateClient<Schema>()` calls.
 */

const SL_NIC_OLD = /^[0-9]{9}[vVxX]$/;
const SL_NIC_NEW = /^[0-9]{12}$/;

export function validateSriLankanNic(raw: string): boolean {
  const trimmed = raw.trim();
  return SL_NIC_OLD.test(trimmed) || SL_NIC_NEW.test(trimmed);
}

export function calculateAgeFromDob(dobIso: string): number {
  const dob = new Date(dobIso);
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

export function checkAgeEligibility(
  dobIso: string,
  bracket: AgeBracket,
): { eligible: boolean; age: number; message: string } {
  const age = calculateAgeFromDob(dobIso);
  switch (bracket) {
    case '8-12':
      return {
        eligible: age >= 8 && age <= 12,
        age,
        message:
          age >= 8 && age <= 12
            ? `Eligible (${age} yrs for 8–12 bracket)`
            : `Not eligible (${age} yrs; requires 8–12)`,
      };
    case '13-19':
      return {
        eligible: age >= 13 && age <= 19,
        age,
        message:
          age >= 13 && age <= 19
            ? `Eligible (${age} yrs for 13–19 bracket)`
            : `Not eligible (${age} yrs; requires 13–19)`,
      };
    case '18+':
      return {
        eligible: age >= 18,
        age,
        message: age >= 18 ? `Eligible (${age} yrs for 18+)` : `Requires 18+ (got ${age})`,
      };
    case '20+':
      return {
        eligible: age >= 20,
        age,
        message: age >= 20 ? `Eligible (${age} yrs for 20+)` : `Requires 20+ (got ${age})`,
      };
  }
}

export function calculateCommissionSplit(grossLkr: number) {
  const platformFeeLkr = Math.round(grossLkr * 0.1);
  return {
    grossLkr,
    platformFeeLkr,
    netPayoutLkr: grossLkr - platformFeeLkr,
  };
}
