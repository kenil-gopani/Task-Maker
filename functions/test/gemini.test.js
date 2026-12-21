const assert = require('node:assert/strict');
const test = require('node:test');
const { generateTaskSummary } = require('../gemini');

test('sends task text with the secret header and returns the generated summary', async () => {
  let requestUrl;
  let requestOptions;
  const summary = await generateTaskSummary('Review the release', 'test-key', async (url, options) => {
    requestUrl = url;
    requestOptions = options;
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'Review the release.' }] } }]
      })
    };
  });

  assert.equal(summary, 'Review the release.');
  assert.equal(requestUrl.includes('test-key'), false);
  assert.equal(requestOptions.headers['x-goog-api-key'], 'test-key');
  assert.match(JSON.parse(requestOptions.body).contents[0].parts[0].text, /Review the release/);
});

test('rejects unsuccessful Gemini responses without returning their body', async () => {
  await assert.rejects(
    generateTaskSummary('Review the release', 'test-key', async () => ({
      ok: false,
      status: 403,
      json: async () => ({ error: { message: 'Sensitive provider details' } })
    })),
    {
      message: 'Gemini request failed (403).'
    }
  );
});

test('rejects a response without summary text', async () => {
  await assert.rejects(
    generateTaskSummary('Review the release', 'test-key', async () => ({
      ok: true,
      json: async () => ({ candidates: [] })
    })),
    {
      message: 'Gemini returned an empty summary.'
    }
  );
});
