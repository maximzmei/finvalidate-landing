const SECURITY_POINTS = [
  {
    title: 'Your code stays yours',
    body: 'You bring your Anthropic API key. Your diff goes directly to Anthropic — not through our servers.',
  },
  {
    title: 'Zero infrastructure',
    body: "No servers to deploy. No accounts to create. FinValidate runs on GitHub's own infrastructure.",
  },
  {
    title: 'PCI-DSS aware',
    body: '29 rules grounded in PCI-DSS v4.0 and OWASP requirements. Built for fintech compliance.',
  },
] as const

export function Security() {
  return (
    <section className="py-20 px-6 bg-[#161b22]/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Built for security-conscious fintech teams
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {SECURITY_POINTS.map((point) => (
            <div
              key={point.title}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-6"
            >
              <h3 className="text-white font-semibold mb-3">{point.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{point.body}</p>
            </div>
          ))}
        </div>
        <div className="border border-green-500/30 bg-green-500/5 rounded-xl p-6 text-center">
          <p className="text-gray-300 text-sm max-w-2xl mx-auto leading-relaxed">
            <span className="text-green-400 font-semibold">
              BYOK means your code diff never touches our servers.
            </span>{' '}
            It goes from GitHub to Anthropic directly — under your API key, your account, your
            data retention policy.
          </p>
        </div>
      </div>
    </section>
  )
}
