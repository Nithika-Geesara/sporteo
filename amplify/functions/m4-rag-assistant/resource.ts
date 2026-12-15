import { defineFunction } from '@aws-amplify/backend';

export const m4RagAssistant = defineFunction({
  name: 'm4-rag-assistant',
  entry: './handler.ts',
  runtime: 22,
  timeoutSeconds: 30,
  memoryMB: 512,
  environment: {
    VECTOR_BUCKET_NAME: 'sporteo-admin-vectors',
    VECTOR_INDEX_NAME: 'sporteo-admin-guides',
  },
});
