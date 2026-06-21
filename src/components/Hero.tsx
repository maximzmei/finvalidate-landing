export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          Catch fintech bugs before they
          <br />
          <span className="text-green-400">cost you money</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          AI code reviewer for TypeScript/Node.js — 29 rules grounded in real production
          incidents. Runs in GitHub Actions, posts a review comment on every PR.
        </p>
        <a
          href="https://github.com/marketplace/actions/finvalidate"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Add to GitHub — free
        </a>
        <p className="mt-4 text-sm text-gray-500">
          No account needed · Bring your own API key · ~$0.002/review · 2-minute setup
        </p>
      </div>
    </section>
  )
}
