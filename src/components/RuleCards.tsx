import { FadeIn } from './FadeIn'

const RULE_CATEGORIES = [
  { icon: '💰', name: 'Decimal arithmetic', example: 'price * qty with number type', count: 4 },
  { icon: '🔢', name: 'Rounding', example: 'Math.round() on money', count: 3 },
  { icon: '🔁', name: 'Idempotency', example: 'POST /payments without key', count: 5 },
  { icon: '📋', name: 'Audit logging', example: 'Balance update without log', count: 4 },
  { icon: '🔐', name: 'PCI-DSS', example: 'Card number in logger.*', count: 7 },
  { icon: '🔒', name: 'TLS / Security', example: 'rejectUnauthorized: false', count: 4 },
  { icon: '🗄️', name: 'DB transactions', example: 'Two UPDATEs outside transaction', count: 2 },
] as const

export function RuleCards() {
  return (
    <section className="py-28 px-6 bg-[#161b22]/30">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">
            RULE LIBRARY
          </p>
          <h2 className="text-4xl font-bold text-white mb-3">
            29 rules. 7 categories. Built from real incidents.
          </h2>
          <p className="text-gray-400">
            Every rule is grounded in a real production failure — not theoretical risk.
          </p>
        </FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {RULE_CATEGORIES.map((cat, i) => (
            <FadeIn key={cat.name} delay={i * 80}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 h-full transition-all duration-300 hover:border-green-500/40 hover:shadow-[0_0_16px_rgba(34,197,94,0.07)] hover:-translate-y-0.5">
                <div className="text-2xl mb-3">{cat.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-1">{cat.name}</h3>
                <p className="text-gray-500 text-xs mb-3 leading-relaxed">{cat.example}</p>
                <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                  {cat.count} rules
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
