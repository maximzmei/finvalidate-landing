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
    <section className="py-20 px-6 bg-[#161b22]/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-3">
          29 rules. 7 categories. Built from real incidents.
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Every rule is grounded in a real production failure — not theoretical risk.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {RULE_CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 hover:border-green-500/40 transition-colors"
            >
              <div className="text-2xl mb-3">{cat.icon}</div>
              <h3 className="text-white font-semibold text-sm mb-1">{cat.name}</h3>
              <p className="text-gray-500 text-xs mb-3 leading-relaxed">{cat.example}</p>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                {cat.count} rules
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
