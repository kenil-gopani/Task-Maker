const { initializeApp } = require('firebase-admin/app');
const { defineSecret } = require('firebase-functions/params');
const { HttpsError, onCall } = require('firebase-functions/v2/https');
const logger = require('firebase-functions/logger');
const { generateTaskSummary } = require('./gemini');

initializeApp();

const GEMINI_API_KEY = defineSecret('GEMINI_API_KEY');
const MAX_TASK_TEXT_LENGTH = 10000;

exports.summarizeTasks = onCall({
  region: 'us-central1',
  cors: ['https://kenil-gopani.github.io'],
  enforceAppCheck: true,
  maxInstances: 3,
  timeoutSeconds: 30,
  memory: '256MiB',
  secrets: [GEMINI_API_KEY]
}, async request => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Sign in before generating a summary.');
  }

  const tasks = request.data?.tasks;
  if (typeof tasks !== 'string' || !tasks.trim()) {
    throw new HttpsError('invalid-argument', 'Enter at least one task.');
  }
  if (tasks.length > MAX_TASK_TEXT_LENGTH) {
    throw new HttpsError('invalid-argument', 'Task text must be 10,000 characters or fewer.');
  }

  const apiKey = GEMINI_API_KEY.value();
  if (!apiKey) {
    throw new HttpsError('failed-precondition', 'Cloud AI is not configured.');
  }

  try {
    const summary = await generateTaskSummary(tasks.trim(), apiKey);
    return { summary };
  } catch (error) {
    logger.error('Gemini task summarization failed.', {
      uid: request.auth.uid,
      errorName: error instanceof Error ? error.name : 'UnknownError'
    });
    throw new HttpsError('unavailable', 'Cloud AI could not create a summary. Try again later.');
  }
});
