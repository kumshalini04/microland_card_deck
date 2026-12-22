const PROVIDERS = [
  {
    name: 'Gemini',
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    key: import.meta.env.VITE_GEMINI_API_KEY,
    model: import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.8-flash',
  },
  {
    name: 'Groq',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    key: import.meta.env.VITE_GROQ_API_KEY,
    model: import.meta.env.VITE_GROQ_MODEL || 'openai/gpt-oss-20b',
  },
];

export async function askLLM({ messages, systemPrompt = 'Be concise.' }) {
  const errors = [];

  for (const provider of PROVIDERS) {
    if (!provider.key) continue;

    try {
      const res = await fetch(provider.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${provider.key}`,
        },
        body: JSON.stringify({
          model: provider.model,
          temperature: 0.3,
          messages: [{ role: 'system', content: systemPrompt }, ...messages],
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`${provider.name} (${res.status}): ${errBody}`);
      }

      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (!text) {
        throw new Error(`${provider.name} returned an empty response.`);
      }

      return { text, provider: provider.name };
    } catch (err) {
      errors.push(err.message || String(err));
    }
  }

  throw new Error(
    errors.join(' | ') || 'No LLM API keys found in .env (set VITE_GEMINI_API_KEY).'
  );
}