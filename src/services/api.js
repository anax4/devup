// Centraliza a base da API (pega do .env)
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

export async function generateMotivation({ name, topic, language = 'pt', style = 'direta', audience = 'devs' } = {}) {
  const res = await fetch(`${BASE}/api/motivation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, topic, language, style, audience })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error || `HTTP ${res.status}`);
  }
  const data = await res.json();
  return data.phrase;
}
