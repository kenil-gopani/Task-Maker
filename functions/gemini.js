const GEMINI_MODEL_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

async function generateTaskSummary(tasks, apiKey, fetchImpl = globalThis.fetch) {
  const response = await fetchImpl(GEMINI_MODEL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `Summarize these tasks in one concise sentence. Do not invent details:\n\n${tasks}`
        }]
      }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 120
      }
    }),
    signal: AbortSignal.timeout(20000)
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Gemini returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(`Gemini request failed (${response.status}).`);
  }

  const summary = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || '')
    .join('')
    .trim();
  if (!summary) {
    throw new Error('Gemini returned an empty summary.');
  }

  return summary;
}

module.exports = { generateTaskSummary };
