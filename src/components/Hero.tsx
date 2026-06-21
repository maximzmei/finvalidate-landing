const CHIPS = [
  'No account needed',
  'Bring your own API key',
  '~$0.002/review',
  '2-min setup',
]

export function Hero() {
  return (
    <section className="relative pt-40 pb-28 px-6 text-center overflow-hidden">
      {/* Radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(34,197,94,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_50%_-5%,rgba(16,185,129,0.08),transparent)]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
          Catch fintech bugs before they
          <br />
          <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
            cost you money
          </span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          AI code reviewer for TypeScript/Node.js — 29 rules grounded in real production
          incidents. Runs in GitHub Actions, posts a review comment on every PR.
        </p>
        <a
          href="https://github.com/marketplace/actions/finvalidate"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_40px_rgba(34,197,94,0.55)]"
        >
          Add to GitHub — free
        </a>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {CHIPS.map((chip) => (
            <span
              key={chip}
              className="text-xs text-gray-400 bg-white/5 border border-white/10 rounded-full px-3 py-1"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
