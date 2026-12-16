import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { m2CourseEnroll } from '../functions/m2-course-enroll/resource';

const schema = a.schema({
  // Starter model retained until M1 base schema is merged into develop
  Todo: a
    .model({
      content: a.string(),
    })
    .authorization((allow) => [allow.guest()]),

  // === M2 ===
  CoachProfile: a
    .model({
      coachId: a.string().required(),
      displayName: a.string().required(),
      email: a.email(),
      phone: a.string(),
      bio: a.string(),
      sports: a.string().array(),
      specializations: a.string().array(),
      qualifications: a.string().array(),
      hourlyRateLkr: a.integer().default(2500),
      sessionTypes: a.string().array(),
      sessionDurations: a.string().array(),
      availableTimeSlots: a.string().array(),
      rating: a.float().default(4.1),
      verificationStatus: a.enum(['PENDING', 'VERIFIED', 'REJECTED']),
      tpVerified: a.boolean().default(true),
      emailVerified: a.boolean().default(false),
      nicSubmitted: a.boolean().default(false),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  AvailabilitySlot: a
    .model({
      coachId: a.string().required(),
      dayOfWeek: a.enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
      dateLabel: a.string().required(),
      startTime: a.string().required(),
      endTime: a.string().required(),
      recurring: a.boolean().default(true),
      status: a.enum(['OPEN', 'BOOKED', 'PROPOSED']),
      sessionId: a.string(),
      proposedByPlayer: a.string(),
      proposedNewDay: a.string(),
      proposedNewTime: a.string(),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  GroupCourse: a
    .model({
      coachId: a.string().required(),
      title: a.string().required(),
      sport: a.string().required(),
      ageCategory: a.enum(['AGE_8_12', 'AGE_13_19', 'AGE_20_PLUS']),
      venue: a.string().required(),
      priceLkr: a.integer().required(),
      durationMinutes: a.integer().required(),
      maxSeats: a.integer().required(),
      enrolledSeats: a.integer().default(0),
      status: a.enum(['OPEN', 'FULL']),
      scheduleLabel: a.string(),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  CourseEnrollment: a
    .model({
      courseId: a.string().required(),
      playerId: a.string().required(),
      playerName: a.string().required(),
      playerDob: a.date().required(),
      ageAtEnrollment: a.integer().required(),
      enrolledAt: a.datetime(),
      paymentOrderId: a.string(),
      status: a.enum(['CONFIRMED', 'CANCELLED']),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  CoachingSession: a
    .model({
      coachId: a.string().required(),
      title: a.string().required(),
      clientName: a.string().required(),
      sessionType: a.enum(['INDIVIDUAL', 'GROUP', 'ONLINE']),
      durationLabel: a.string().required(),
      venue: a.string().required(),
      priceLkr: a.integer().required(),
      sessionDate: a.string().required(),
      startTime: a.string().required(),
      endTime: a.string(),
      status: a.enum([
        'SCHEDULED',
        'RESCHEDULE_PROPOSED',
        'COMPLETED',
        'CANCELLED',
      ]),
      attendanceStatus: a.enum(['PENDING', 'PRESENT', 'ABSENT']),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  CoachReview: a
    .model({
      coachId: a.string().required(),
      sessionId: a.string().required(),
      playerName: a.string().required(),
      rating: a.float().required(),
      comment: a.string().required(),
      verifiedBooking: a.boolean().default(true),
      createdAt: a.datetime(),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  ClubRecruitmentInvite: a
    .model({
      coachId: a.string().required(),
      clubId: a.string().required(),
      clubName: a.string().required(),
      clubLogo: a.string(),
      roleTitle: a.string().required(),
      programType: a.string().required(),
      description: a.string().required(),
      expiresInDays: a.integer().required(),
      status: a.enum(['PENDING', 'ACCEPTED', 'DECLINED']),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  CourseEnrollResponse: a.customType({
    ok: a.boolean().required(),
    statusCode: a.integer().required(),
    computedAge: a.integer().required(),
    remainingSeats: a.integer().required(),
    message: a.string().required(),
  }),

  enrollInGroupCourse: a
    .mutation()
    .arguments({
      courseId: a.string().required(),
      playerDob: a.string().required(),
      ageCategory: a.string().required(),
      currentSeats: a.integer().required(),
      maxSeats: a.integer().required(),
    })
    .returns(a.ref('CourseEnrollResponse'))
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(m2CourseEnroll)),
  // === END M2 ===
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
