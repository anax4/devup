import { useCallback, useEffect, useState } from 'react';
import { generateMotivation } from '../services/api';

const FALLBACKS = [
  'Você não precisa saber tudo para começar.',
  'Síndrome do impostor mente; seus commits contam a verdade.',
  'Perfeito nunca entregue < entregue hoje.',
  'Cada erro é um teste unitário da sua evolução.'
];

export function useMotivation(defaultPayload = {
  topic: 'foco e consistência',
  language: 'pt',
  style: 'direta',
  audience: 'devs'
}) {
  const [phrase, setPhrase] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastError, setLastError] = useState(null);

  const run = useCallback(async (payload = defaultPayload) => {
    setLoading(true);
    setLastError(null);
    try {
      const text = await generateMotivation(payload);
      setPhrase(text || '');
    } catch (e) {
      // fallback local se a IA falhar
      const rnd = Math.floor(Math.random() * FALLBACKS.length);
      setPhrase(FALLBACKS[rnd]);
      setLastError(e);
    } finally {
      setLoading(false);
    }
  }, [defaultPayload]);

  useEffect(() => {
    run(defaultPayload);
  }, [run, defaultPayload]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Enter') run(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [run]);

  return { phrase, loading, lastError, generate: run };
}
