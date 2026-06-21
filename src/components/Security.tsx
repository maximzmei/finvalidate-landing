import { FadeIn } from './FadeIn'

const SECURITY_POINTS = [
  {
    icon: '🔑',
    title: 'Your code stays yours',
    body: 'You bring your Anthropic API key. Your diff goes directly to Anthropic — not through our servers.',
  },
  {
    icon: '⚡',
    title: 'Zero infrastructure',
    body: "No servers to deploy. No accounts to create. FinValidate runs on GitHub's own infrastructure.",
  },
  {
    icon: '🛡️',
    title: 'PCI-DSS aware',
    body: '29 rules grounded in PCI-DSS v4.0 and OWASP requirements. Built for fintech compliance.',
  },
] as const

export function Security() {
  return (
    <section className="py-28 px-6 bg-[#161b22]/30">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            BUILT FOR FINTECH
          </p>
          <h2 className="text-4xl font-bold text-white">
            Built for security-conscious fintech teams
          </h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {SECURITY_POINTS.map((point, i) => (
            <FadeIn key={point.title} delay={i * 120}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 h-full transition-all duration-300 hover:border-green-500/40 hover:shadow-[0_0_16px_rgba(34,197,94,0.07)]">
                <div className="text-2xl mb-3">{point.icon}</div>
                <h3 className="text-white font-semibold mb-3">{point.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{point.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={200}>
          <div className="border border-green-500/30 bg-green-500/5 rounded-xl p-6 text-center">
            <p className="text-gray-300 text-sm max-w-2xl mx-auto leading-relaxed">
              <span className="text-green-400 font-semibold">
                BYOK means your code diff never touches our servers.
              </span>{' '}
              It goes from GitHub to Anthropic directly — under your API key, your account, your
              data retention policy.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
