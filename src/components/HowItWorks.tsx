import { FadeIn } from './FadeIn'

const YAML_SNIPPET = `name: FinValidate
on:
  pull_request:
jobs:
  finvalidate:
    runs-on: ubuntu-latest
    steps:
      - uses: maximzmei/finvalidate@v1
        with:
          github-token: \${{ secrets.GITHUB_TOKEN }}
          anthropic-api-key: \${{ secrets.ANTHROPIC_API_KEY }}`

const STEPS = [
  {
    number: '01',
    title: 'Add API key',
    description: 'GitHub Settings → Secrets → ANTHROPIC_API_KEY',
  },
  {
    number: '02',
    title: 'Create workflow',
    description: 'Add .github/workflows/finvalidate.yml using the snippet below',
  },
  {
    number: '03',
    title: 'Get review',
    description: 'Every PR gets a review comment automatically',
  },
] as const

export function HowItWorks() {
  const handleCopy = () => {
    navigator.clipboard.writeText(YAML_SNIPPET).catch(() => {})
  }

  return (
    <section className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            GET STARTED
          </p>
          <h2 className="text-4xl font-bold text-white mb-3">
            Three steps. Zero infrastructure.
          </h2>
          <p className="text-gray-400">No server to deploy. No account to create.</p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {STEPS.map((step, i) => (
            <FadeIn key={step.number} delay={i * 120} className="text-center">
              <div className="text-5xl font-bold text-green-400/20 mb-3">{step.number}</div>
              <h3 className="text-white font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm">{step.description}</p>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363d]">
              <span className="text-gray-400 text-xs font-mono">
                .github/workflows/finvalidate.yml
              </span>
              <button
                onClick={handleCopy}
                className="text-xs text-gray-500 hover:text-white transition-colors px-2 py-1 rounded hover:bg-[#30363d]"
              >
                Copy
              </button>
            </div>
            <pre className="p-5 text-sm text-gray-300 font-mono overflow-x-auto leading-relaxed">
              {YAML_SNIPPET}
            </pre>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
