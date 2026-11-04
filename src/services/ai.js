const axios = require('axios');

const GROK_API_KEY = process.env.GROK_API_KEY;
const GROK_API_BASE = process.env.GROK_API_BASE || 'https://api.x.ai/v1';

async function summarizeNote(content) {
  if (!GROK_API_KEY) {
    throw new Error('GROK_API_KEY not set');
  }
  const response = await axios.post(
    `${GROK_API_BASE}/chat/completions`,
    {
      model: 'grok-1',
      messages: [
        { role: 'system', content: 'Summarize pentest notes concisely.' },
        { role: 'user', content: `Summarize in 3 bullets:\n\n${content}` }
      ],
      temperature: 0.3
    },
    {
      headers: {
        Authorization: `Bearer ${GROK_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  return response.data.choices[0].message.content;
}

module.exports = { summarizeNote };
