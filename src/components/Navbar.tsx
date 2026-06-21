export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-[#30363d] bg-[#0d1117]/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-white font-semibold text-lg tracking-tight">FinValidate</span>
        <a
          href="https://github.com/maximzmei/finvalidate"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          GitHub →
        </a>
      </div>
    </nav>
  )
}
