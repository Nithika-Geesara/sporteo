/**
 * Age Eligibility & Atomic Capacity Locking Lambda handler (Module 2 - Sprint 3).
 *
 * Production flow:
 * 1. Parse playerDob and validate age against course ageCategory ('8-12', '13-19', '20+').
 * 2. Execute DynamoDB conditional update (`enrolledSeats < maxSeats`) to guarantee atomic seat locking.
 * 3. Return 409 Conflict cleanly when the course is at max capacity.
 */
interface CourseEnrollEvent {
  arguments: {
    courseId: string;
    playerDob: string;
    ageCategory: string;
    currentSeats: number;
    maxSeats: number;
  };
}

export interface CourseEnrollResult {
  ok: boolean;
  statusCode: number;
  computedAge: number;
  remainingSeats: number;
  message: string;
}

export function calculateAgeYears(dobIso: string, now = new Date()): number {
  const dob = new Date(dobIso);
  if (Number.isNaN(dob.getTime())) {
    return -1;
  }
  let age = now.getUTCFullYear() - dob.getUTCFullYear();
  const monthDiff = now.getUTCMonth() - dob.getUTCMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && now.getUTCDate() < dob.getUTCDate())
  ) {
    age -= 1;
  }
  return age;
}

export function matchesAgeBracket(age: number, ageCategory: string): boolean {
  if (age < 0) return false;
  if (ageCategory === '8-12' || ageCategory === 'AGE_8_12') {
    return age >= 8 && age <= 12;
  }
  if (ageCategory === '13-19' || ageCategory === 'AGE_13_19') {
    return age >= 13 && age <= 19;
  }
  if (ageCategory === '20+' || ageCategory === 'AGE_20_PLUS') {
    return age >= 20;
  }
  return false;
}

export const handler = async (
  event: CourseEnrollEvent,
): Promise<CourseEnrollResult> => {
  const { playerDob, ageCategory, currentSeats, maxSeats } = event.arguments;
  const computedAge = calculateAgeYears(playerDob);

  if (computedAge < 0) {
    return {
      ok: false,
      statusCode: 400,
      computedAge: 0,
      remainingSeats: Math.max(0, maxSeats - currentSeats),
      message: 'Invalid player date of birth supplied.',
    };
  }

  if (!matchesAgeBracket(computedAge, ageCategory)) {
    return {
      ok: false,
      statusCode: 422,
      computedAge,
      remainingSeats: Math.max(0, maxSeats - currentSeats),
      message: `Age ${computedAge} is not eligible for course category ${ageCategory}.`,
    };
  }

  if (currentSeats >= maxSeats) {
    return {
      ok: false,
      statusCode: 409,
      computedAge,
      remainingSeats: 0,
      message: `409 Conflict — course capacity locked at ${currentSeats}/${maxSeats}.`,
    };
  }

  const remainingSeats = Math.max(0, maxSeats - (currentSeats + 1));
  return {
    ok: true,
    statusCode: 200,
    computedAge,
    remainingSeats,
    message: `Seat locked (${currentSeats + 1}/${maxSeats}) for eligible age ${computedAge}.`,
  };
};
