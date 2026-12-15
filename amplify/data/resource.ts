import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { m4RagAssistant } from '../functions/m4-rag-assistant/resource';

const schema = a.schema({
  // Starter model retained until M1-M3 base schema is merged into develop
  Todo: a
    .model({
      content: a.string(),
    })
    .authorization((allow) => [allow.guest()]),

  // === M4 ===
  SavedCoach: a
    .model({
      coachId: a.string().required(),
      coachName: a.string().required(),
      sport: a.string().required(),
      savedAt: a.datetime(),
      owner: a.string(),
    })
    .authorization((allow) => [allow.owner()]),

  AiFeedbackLog: a
    .model({
      messageId: a.string().required(),
      question: a.string().required(),
      answer: a.string().required(),
      rating: a.enum(['UP', 'DOWN']),
      sourceDocs: a.string().array(),
      owner: a.string(),
    })
    // Add allow.group('SYSTEM_ADMIN').to(['read']) once M1 Cognito groups are merged
    .authorization((allow) => [allow.owner()]),

  NotificationAlert: a
    .model({
      recipientUserId: a.string().required(),
      module: a.enum(['M1', 'M2', 'M3', 'M4', 'M5']),
      title: a.string().required(),
      message: a.string().required(),
      read: a.boolean().default(false),
      actionRoute: a.string(),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(['read']),
    ]),

  RagAssistantResponse: a.customType({
    answer: a.string().required(),
    sources: a.string().array().required(),
    outOfScope: a.boolean().required(),
  }),

  askSportsAssistant: a
    .query()
    .arguments({
      question: a.string().required(),
    })
    .returns(a.ref('RagAssistantResponse'))
    .authorization((allow) => [allow.authenticated()])
    .handler(a.handler.function(m4RagAssistant)),
  // === END M4 ===
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
