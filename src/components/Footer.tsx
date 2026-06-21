export function Footer() {
  return (
    <footer className="border-t border-[#30363d] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-gray-500 text-sm">FinValidate · MIT License</span>
        <div className="flex items-center gap-6 text-sm">
          <a
            href="https://github.com/maximzmei/finvalidate"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://github.com/marketplace/actions/finvalidate"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            Marketplace
          </a>
        </div>
      </div>
    </footer>
  )
}
