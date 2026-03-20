import { useMemo } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import PrimaryButton from './components/PrimaryButton';
import PhraseCard from './components/PhraseCard';
import { useMotivation } from './hooks/useMotivation';

export default function App() {

  const defaultPayload = useMemo(() => ({
    topic: 'foco e consistência',
    language: 'pt',
    style: 'direta',
    audience: 'devs'
  }), []);

  const { phrase, loading, lastError, generate } = useMotivation(defaultPayload);

  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-[#05050a]">
      <div className="tech-grid pointer-events-none" aria-hidden />
      <div className="aurora one" aria-hidden />
      <div className="aurora two" aria-hidden />
      <div className="radial-vignette" aria-hidden />
      <div className="noise-layer" aria-hidden />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar title="DevUp!" />

        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center gap-5 sm:gap-6">
          <h2 className="gradient-text font-semibold leading-tight
                         text-[clamp(1.4rem,4.5vw,2.5rem)] sm:text-[clamp(1.8rem,4vw,3rem)] md:text-[clamp(2rem,3.5vw,3.5rem)] max-w-[22ch]">
            Seu talento não é sorte. É repetição, coragem e <span className="underline decoration-violet-400/60">entrega</span>.
          </h2>

          <PrimaryButton onClick={() => generate()} disabled={loading}>
            {loading ? 'Gerando...' : 'Gerar frase'}
          </PrimaryButton>

          <PhraseCard phrase={phrase} />

          {lastError && (
            <p className="text-white/60 text-xs sm:text-sm">
              (IA indisponível agora; exibindo frase local)
            </p>
          )}

          <p className="text-white/60 text-xs sm:text-sm">
            Pressione <kbd className="kbd">Enter</kbd> para gerar novamente.
          </p>
        </main>

        <footer className="safe-pad py-3 text-center text-[13px] text-white/55">
          © {new Date().getFullYear()} DevUp — Pequenos empurrões. Grandes entregas.
        </footer>
      </div>
    </div>
  );
}
