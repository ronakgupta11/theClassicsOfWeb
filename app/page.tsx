import Link from "next/link";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <header className="mb-16 border-4 border-[#8b4513] p-8 bg-[#fdfbf7] shadow-[8px_8px_0px_0px_rgba(139,69,19,0.3)]">
        <div className="text-center mb-6">
          <pre className="text-xs sm:text-sm text-[#8b4513] font-bold overflow-x-auto whitespace-pre">
{`╔══════════════════════════════════════════════╗
║      THE CLASSICS OF WEB: 1991-2010          ║
╚══════════════════════════════════════════════╝`}
          </pre>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold mb-6 text-center tracking-tight">
          The Classics of Web
        </h1>

        <p className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto text-center mb-6">
          <span className="font-bold">Est. 2025</span> • A digital archive documenting how websites
          were built before modern frameworks, the problems engineers faced,
          and why today&apos;s abstractions exist.
        </p>

        <div className="flex justify-center gap-4 text-sm border-t-2 border-[#d4c5a9] pt-4">
          <span>📜 Stories</span>
          <span>•</span>
          <span>🔧 Technical Evolution</span>
          <span>•</span>
          <span>🌐 Web History</span>
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <Card
          title="📚 Stories"
          description="Real-world problems engineers faced in the early web days. Debugging nightmares, architectural decisions, and legendary incidents."
          href="/stories"
        />
        <Card
          title="⚡ Evolution"
          description="How web technologies evolved from simple HTML to modern frameworks. Understanding the why behind today's tools."
          href="/evolution"
        />
      </div>

      <section className="border-2 border-[#8b4513] p-8 bg-[#fdfbf7] mb-12">
        <h2 className="text-2xl font-bold mb-4 text-center border-b-2 border-[#d4c5a9] pb-2">
          &gt;&gt; Help Document Web History
        </h2>
        <p className="mb-6 text-center leading-relaxed">
          Know a classic web story or technical evolution? This is an open-source
          project. Your contributions help preserve web history for future developers.
        </p>
        <div className="flex justify-center">
          <Link
            href="/contribute"
            className="inline-block px-8 py-3 bg-[#8b4513] text-[#f5f1e8] border-2 border-[#5a3310] hover:bg-[#a0522d] transition-all font-bold shadow-[4px_4px_0px_0px_rgba(90,51,16,1)] hover:shadow-[2px_2px_0px_0px_rgba(90,51,16,1)] hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            [ Contribute Now ]
          </Link>
        </div>
      </section>

      <footer className="text-center text-sm border-t-2 border-[#d4c5a9] pt-8">
        <p className="mb-2">
          <span className="font-bold">Mission:</span> Preserve web history through stories and technical documentation
        </p>
        <p className="text-[#5a5a5a]">
          Because understanding the past helps us build a better future
        </p>
      </footer>
    </div>
  );
}
