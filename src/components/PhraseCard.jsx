export default function PhraseCard({ phrase }) {
  if (!phrase) return null;
  return (
    <section className="w-full max-w-2xl px-2 sm:px-4" aria-live="polite" aria-atomic="true">
      <div className="glass-card mt-3 sm:mt-4">
        <div className="card-chrome" />
        <p className="text-base sm:text-lg md:text-2xl">{phrase}</p>
      </div>
    </section>
  );
}
