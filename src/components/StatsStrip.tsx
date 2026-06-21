const STATS = [
  { value: '29', label: 'fintech-specific rules' },
  { value: '7', label: 'bug categories' },
  { value: '~$0.002', label: 'avg cost per PR review' },
]

export function StatsStrip() {
  return (
    <section className="border-y border-[#30363d] py-10 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
