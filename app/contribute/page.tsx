export default function ContributePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12 border-4 border-[#8b4513] p-8 bg-[#fdfbf7] shadow-[6px_6px_0px_0px_rgba(139,69,19,0.3)]">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">✍️</span>
          <h1 className="text-4xl font-bold">Contribute to the Archive</h1>
        </div>
        <p className="text-lg leading-relaxed border-t-2 border-[#d4c5a9] pt-4">
          Help document the history and evolution of web technologies.
          Share your knowledge and preserve web history for future developers.
        </p>
      </header>

      <div className="space-y-8">
        <section className="border-2 border-[#8b4513] p-6 bg-[#fdfbf7]">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-[#d4c5a9] pb-2">
            &gt;&gt; How to Contribute
          </h2>
          <ol className="list-decimal list-inside space-y-3 leading-relaxed">
            <li className="font-bold">Fork the repository</li>
            <li>
              Add your Markdown file to{" "}
              <code className="bg-[#2b2b2b] text-[#00ff00] px-2 py-1 text-sm">
                content/stories/
              </code>{" "}
              or{" "}
              <code className="bg-[#2b2b2b] text-[#00ff00] px-2 py-1 text-sm">
                content/evolution/
              </code>
            </li>
            <li>Follow the content template (see below)</li>
            <li className="font-bold">Open a Pull Request</li>
          </ol>
        </section>

        <section className="border-2 border-[#8b4513] p-6 bg-[#fdfbf7]">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-[#d4c5a9] pb-2">
            &gt;&gt; Content Template
          </h2>
          <pre className="bg-[#2b2b2b] text-[#00ff00] p-4 overflow-x-auto border-2 border-[#444]">
{`---
title: "Your Title Here"
description: "A brief description"
date: "2025-01-29"
---

Your content here in Markdown format...`}
          </pre>
        </section>

        <section className="border-2 border-[#8b4513] p-6 bg-[#fdfbf7]">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-[#d4c5a9] pb-2">
            &gt;&gt; Guidelines
          </h2>
          <ul className="space-y-2 leading-relaxed">
            <li>❌ No AI-written spam</li>
            <li>📚 Cite sources when possible</li>
            <li>✨ Focus on clarity, not hype</li>
            <li>📖 Prefer stories over buzzwords</li>
            <li>🎯 Keep it simple and readable</li>
          </ul>
        </section>

        <section className="border-2 border-[#8b4513] p-6 bg-[#fdfbf7]">
          <h2 className="text-2xl font-bold mb-4 border-b-2 border-[#d4c5a9] pb-2">
            &gt;&gt; What to Write About
          </h2>
          <div className="space-y-6">
            <div className="border-l-4 border-[#8b4513] pl-4">
              <h3 className="font-bold text-lg mb-2">📚 Stories</h3>
              <p className="leading-relaxed text-[#5a5a5a]">
                Real problems engineers faced, debugging nightmares, architectural
                decisions, or interesting technical incidents from web history.
              </p>
            </div>
            <div className="border-l-4 border-[#4a6fa5] pl-4">
              <h3 className="font-bold text-lg mb-2">⚡ Evolution</h3>
              <p className="leading-relaxed text-[#5a5a5a]">
                How and why web technologies evolved. What problems existed before
                modern frameworks, and why certain abstractions were created.
              </p>
            </div>
          </div>
        </section>

        <div className="text-center border-2 border-[#8b4513] p-8 bg-[#fdfbf7]">
          <p className="mb-4 font-bold">Ready to contribute?</p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-[#8b4513] text-[#f5f1e8] border-2 border-[#5a3310] hover:bg-[#a0522d] transition-all font-bold shadow-[4px_4px_0px_0px_rgba(90,51,16,1)] hover:shadow-[2px_2px_0px_0px_rgba(90,51,16,1)] hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            [ Visit GitHub Repository ]
          </a>
        </div>
      </div>
    </div>
  );
}
