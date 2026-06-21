const FREE_FEATURES = [
  'All 29 fintech rules',
  'Unlimited PRs',
  '.finvalidate.yml config',
  'No account needed',
  '~$0.002/review (your Anthropic cost)',
]

const PRO_FEATURES = [
  'Everything in Free',
  'Priority model (Sonnet)',
  'Custom rules',
  'License key — no BYOK needed',
  'Priority support',
]

export function Pricing() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple pricing</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <div className="bg-[#161b22] border border-green-500/50 rounded-xl p-8 flex flex-col">
            <div className="text-green-400 text-sm font-semibold mb-2">Free</div>
            <div className="text-4xl font-bold text-white mb-1">$0</div>
            <p className="text-gray-500 text-sm mb-6">Bring your own Anthropic API key</p>
            <ul className="space-y-3 mb-8 text-sm text-gray-300 flex-1">
              {FREE_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://github.com/marketplace/actions/finvalidate"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-green-500 hover:bg-green-400 text-black font-semibold py-3 rounded-lg transition-colors"
            >
              Add to GitHub — free
            </a>
          </div>

          {/* Pro */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 flex flex-col opacity-70">
            <div className="text-gray-400 text-sm font-semibold mb-2">Pro</div>
            <div className="text-3xl font-bold text-white mb-1">Coming soon</div>
            <p className="text-gray-500 text-sm mb-6">No API key needed</p>
            <ul className="space-y-3 mb-8 text-sm text-gray-500 flex-1">
              {PRO_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gray-600 mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              disabled
              className="w-full text-center bg-[#0d1117] text-gray-600 font-semibold py-3 rounded-lg cursor-not-allowed border border-[#30363d]"
            >
              Join waitlist
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
