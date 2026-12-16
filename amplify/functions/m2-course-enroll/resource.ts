import { defineFunction } from '@aws-amplify/backend';

export const m2CourseEnroll = defineFunction({
  name: 'm2-course-enroll',
  entry: './handler.ts',
  runtime: 22,
  timeoutSeconds: 15,
  memoryMB: 256,
});
