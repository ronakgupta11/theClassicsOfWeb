import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b-4 border-[#8b4513] bg-[#fdfbf7] shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xl font-bold hover:text-[#a0522d] transition-colors flex items-center gap-2"
          >
            <span className="text-2xl">🌐</span>
            <span className="border-b-2 border-transparent hover:border-[#8b4513]">
              The Classics of Web
            </span>
          </Link>

          <div className="flex gap-6 text-sm sm:text-base">
            <Link
              href="/stories"
              className="hover:text-[#a0522d] transition-colors px-3 py-1 border-2 border-transparent hover:border-[#d4c5a9] hover:bg-[#f5f1e8]"
            >
              [ Stories ]
            </Link>
            <Link
              href="/evolution"
              className="hover:text-[#a0522d] transition-colors px-3 py-1 border-2 border-transparent hover:border-[#d4c5a9] hover:bg-[#f5f1e8]"
            >
              [ Evolution ]
            </Link>
            <Link
              href="/contribute"
              className="hover:text-[#a0522d] transition-colors px-3 py-1 border-2 border-transparent hover:border-[#d4c5a9] hover:bg-[#f5f1e8]"
            >
              [ Contribute ]
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
