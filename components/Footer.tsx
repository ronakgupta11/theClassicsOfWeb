export default function Footer() {
  return (
    <footer className="border-t-4 border-[#8b4513] bg-[#fdfbf7] mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="border-2 border-[#d4c5a9] p-6 bg-[#f5f1e8]">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm mb-4">
            <div className="mb-4 md:mb-0">
              <p className="font-bold mb-2">© 2025 The Classics of Web</p>
              <p className="text-[#5a5a5a]">
                Open source • Community-driven • Preserving web history
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#a0522d] transition-colors font-bold border-2 border-[#8b4513] px-4 py-2 hover:bg-[#8b4513] hover:text-[#f5f1e8]"
              >
                💾 GitHub
              </a>
              <a
                href="/contribute"
                className="hover:text-[#a0522d] transition-colors font-bold border-2 border-[#8b4513] px-4 py-2 hover:bg-[#8b4513] hover:text-[#f5f1e8]"
              >
                ✍️ Contribute
              </a>
            </div>
          </div>

          <div className="border-t-2 border-[#d4c5a9] pt-4 text-center text-xs">
            <p className="text-[#5a5a5a]">
              Built with Next.js • Styled with nostalgia • Powered by community contributions
            </p>
            <p className="mt-2 text-[#8b4513] font-bold">
              &lt;/&gt; Remembering the web that built the web we know today
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
