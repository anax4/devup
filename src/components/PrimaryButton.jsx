export default function PrimaryButton({ onClick, disabled, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="relative z-10 group inline-flex items-center justify-center
                 px-4 py-2 sm:px-6 sm:py-3 rounded-xl
                 text-base sm:text-lg font-medium
                 bg-white/5 backdrop-blur-md border border-white/15
                 hover:border-violet-400/60 disabled:opacity-60
                 shadow-[0_0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_25px_rgba(139,92,246,0.35)]
                 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
      aria-busy={disabled ? 'true' : 'false'}
    >
      <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/0 via-violet-400/20 to-fuchsia-500/0 opacity-0 group-hover:opacity-100 blur-[10px] transition-opacity" />
      {children}
    </button>
  );
}
