import { FadeIn } from './FadeIn'

const PAIN_CARDS = [
  {
    icon: '⚠️',
    rule: 'FIN-001',
    title: 'Wrong invoice total',
    code: 'price * quantity // number type',
    flow: 'Float error → wrong invoice → chargeback',
    cost: 'Every chargeback costs merchants $128 in processing alone — before refunding the original amount.',
    source: 'Mastercard, 2025',
  },
  {
    icon: '🔓',
    rule: 'FIN-019',
    title: 'CVV in your logs',
    code: 'logger.info({ card, cvv })',
    flow: 'PCI-DSS violation → mandatory audit',
    cost: 'PCI DSS non-compliance: $5,000–$100,000/month. Forensic investigation: $12,000–$100,000.',
    source: 'PCI SSC',
  },
  {
    icon: '🔁',
    rule: 'FIN-012',
    title: 'Double charge on retry',
    code: 'POST /payments // no Idempotency-Key',
    flow: 'Network timeout → retry → double charge',
    cost: '0.6–1% of card-not-present transactions end in retry. Without idempotency: every retry is a potential double charge.',
    source: 'Industry standard',
  },
]

export function Pain() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            WHAT GOES WRONG
          </p>
          <h2 className="text-4xl font-bold text-white mb-3">
            What slips through code review
          </h2>
          <p className="text-gray-400">Three fintech bugs. Three real costs.</p>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {PAIN_CARDS.map((card, i) => (
            <FadeIn key={card.rule} delay={i * 120}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col h-full transition-all duration-300 hover:border-green-500/40 hover:shadow-[0_0_20px_rgba(34,197,94,0.07)] hover:-translate-y-0.5">
                <div className="text-2xl mb-3">{card.icon}</div>
                <div className="text-xs text-green-400 font-mono mb-2">{card.rule}</div>
                <h3 className="text-lg font-semibold text-white mb-3">{card.title}</h3>
                <code className="block text-sm text-gray-400 font-mono bg-[#0d1117] rounded px-3 py-2 mb-3">
                  {card.code}
                </code>
                <p className="text-xs text-gray-500 mb-4">{card.flow}</p>
                <p className="text-sm text-red-400 flex-1">{card.cost}</p>
                <p className="text-xs text-gray-600 mt-3">Source: {card.source}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={400} className="text-center mt-10">
          <p className="text-gray-400 text-lg">
            FinValidate catches all three.{' '}
            <span className="text-white font-semibold">Before merge.</span>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
