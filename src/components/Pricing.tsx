import { FadeIn } from './FadeIn'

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
    <section className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            PRICING
          </p>
          <h2 className="text-4xl font-bold text-white">Simple pricing</h2>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <FadeIn delay={100}>
            <div className="bg-[#161b22] border border-green-500/50 rounded-xl p-8 flex flex-col h-full shadow-[0_0_30px_rgba(34,197,94,0.06)]">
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
                className="block w-full text-center bg-green-500 hover:bg-green-400 text-black font-semibold py-3 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:shadow-[0_0_25px_rgba(34,197,94,0.45)]"
              >
                Add to GitHub — free
              </a>
            </div>
          </FadeIn>

          {/* Pro */}
          <FadeIn delay={200}>
            <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 flex flex-col h-full opacity-70">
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
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
