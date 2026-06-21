import { FadeIn } from './FadeIn'

export function Solution() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            HOW IT WORKS
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            FinValidate catches it. Before merge.
          </h2>
          <p className="text-gray-400">
            Real AI review comment posted directly on your PR.
          </p>
        </FadeIn>

        <FadeIn delay={150}>
          {/* PR Comment Mock */}
          <div className="border border-[#30363d] rounded-xl overflow-hidden mb-8">
            {/* Comment header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-[#161b22] border-b border-[#30363d]">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0">
                FV
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white text-sm font-semibold">finvalidate</span>
                <span className="text-gray-500 text-sm">bot reviewed just now</span>
              </div>
            </div>

            {/* Comment body */}
            <div className="p-6 bg-[#0d1117]">
              <p className="text-gray-600 font-mono text-xs mb-4">{'<!-- finvalidate-review -->'}</p>

              <div className="border border-red-500/30 rounded-lg p-4 mb-4 bg-red-500/5">
                <p className="text-red-400 font-semibold text-sm mb-1">
                  🔴 CRITICAL — FIN-001: Float arithmetic on monetary value
                </p>
                <p className="text-gray-500 text-xs font-mono mb-3">src/payment.ts:42</p>
                <p className="text-gray-300 text-sm mb-4">
                  <code className="bg-[#161b22] px-1.5 py-0.5 rounded font-mono text-xs">
                    price * quantity
                  </code>{' '}
                  uses{' '}
                  <code className="bg-[#161b22] px-1.5 py-0.5 rounded font-mono text-xs">
                    number
                  </code>{' '}
                  type — floating-point arithmetic on monetary values causes rounding errors that
                  compound across transactions.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-red-400 text-xs mb-1.5">Before</p>
                    <pre className="bg-[#161b22] p-3 rounded text-gray-300 text-xs font-mono overflow-x-auto">
                      {`const total = price * quantity`}
                    </pre>
                  </div>
                  <div>
                    <p className="text-green-400 text-xs mb-1.5">After</p>
                    <pre className="bg-[#161b22] p-3 rounded text-gray-300 text-xs font-mono overflow-x-auto">
                      {`const total = new Decimal(price)\n  .mul(quantity)`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="border border-[#30363d] rounded-lg p-3 bg-[#161b22]/50">
                <p className="text-gray-400 text-sm">
                  ✅ No other fintech rule violations found.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://github.com/maximzmei/finvalidate/pulls"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition-colors text-sm"
            >
              {/* TODO: replace href with actual E2E PR URL after running E2E test */}
              See a real review on GitHub →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
