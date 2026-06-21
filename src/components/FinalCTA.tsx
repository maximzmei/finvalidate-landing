import { FadeIn } from './FadeIn'

export function FinalCTA() {
  return (
    <section className="py-32 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(34,197,94,0.1),transparent)]" />
      <FadeIn className="relative max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-5">
          READY TO START
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Stop letting fintech bugs<br />reach production.
        </h2>
        <p className="text-gray-400 mb-10 text-lg">2-minute setup. No account. No credit card.</p>
        <a
          href="https://github.com/marketplace/actions/finvalidate"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-400 text-black font-bold px-10 py-4 rounded-lg text-lg transition-all duration-200 shadow-[0_0_25px_rgba(34,197,94,0.35)] hover:shadow-[0_0_45px_rgba(34,197,94,0.6)]"
        >
          Add to GitHub — free →
        </a>
      </FadeIn>
    </section>
  )
}
