/* eslint-disable no-undef */
import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const MODEL = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const buildPrompt = ({ topic, context, language = 'pt', style = 'concisa', audience = 'desenvolvedores' }) => `
Voce e uma assistente de mensagens motivacionais voltadas para ${audience}.
Gere UMA (1) frase original, em ${language}, curta e ${style} (max. 240 caracteres).
O tom deve lembrar uma psicologa acolhedora dando uma dica pratica para aliviar a pressao e tirar um peso emocional.
Soe humana, calma, empatica e segura, sem dramatizar.
Evite cliches batidos, nada de "acredite nos seus sonhos" sem contexto.
Se for natural, use 1 emoji (no maximo).
Personalize levemente com o tema: ${topic ?? 'produtividade, foco e aprendizado continuo'}.
Se houver contexto pessoal, use com delicadeza: ${context || 'nenhum contexto adicional'}.
Nao inclua hashtags, quebras de linha, aspas no inicio ou no final, nem prefixos.

Formato de saida: apenas a frase, sem prefixos.
`;

async function generatePhrase(prompt) {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.9,
      max_tokens: 120
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Groq HTTP ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim() || '';
  return text.replace(/"/g, '').trim();
}

app.get('/health', (_, res) => res.json({ ok: true }));

app.get('/models', async (_, res) => {
  try {
    const response = await fetch('https://api.groq.com/openai/v1/models', {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const usable = (data.data || []).map((model) => ({
      name: model.id,
      displayName: model.id
    }));
    res.json({ usable });
  } catch (e) {
    res.status(500).json({ error: e?.message });
  }
});

app.get('/motivation', async (req, res) => {
  try {
    const { topic = 'foco e consistencia', context = '', language = 'pt' } = req.query;
    const prompt = buildPrompt({ topic, context, language });
    const text = await generatePhrase(prompt);
    return res.json({ phrase: text });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Falha ao gerar frase', details: err?.message });
  }
});

app.post('/api/motivation', async (req, res) => {
  try {
    const { topic, context = '', language = 'pt', style = 'direta', audience = 'devs' } = req.body || {};
    const prompt = buildPrompt({
      topic,
      context,
      language,
      style,
      audience: audience || 'desenvolvedores'
    });
    const text = await generatePhrase(prompt);
    return res.json({ phrase: text, meta: { model: MODEL, language, style, topic, context } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Falha ao gerar frase', details: err?.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`DevUp API on http://localhost:${PORT}`));
