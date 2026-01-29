import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

export async function generateStaticParams() {
  const evolutionDirectory = path.join(process.cwd(), "content/evolution");

  if (!fs.existsSync(evolutionDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(evolutionDirectory);

  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => ({
      slug: fileName.replace(/\.md$/, ""),
    }));
}

export default async function EvolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const evolutionDirectory = path.join(process.cwd(), "content/evolution");
  const fullPath = path.join(evolutionDirectory, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    notFound();
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12 border-4 border-[#8b4513] p-8 bg-[#fdfbf7] shadow-[6px_6px_0px_0px_rgba(139,69,19,0.3)]">
        <div className="mb-4">
          <span className="text-sm font-bold bg-[#4a6fa5] text-[#f5f1e8] px-3 py-1 border-2 border-[#2c4a6b]">
            ⚡ EVOLUTION
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
          {data.title}
        </h1>
        {data.date && (
          <time
            className="text-sm font-bold text-[#8b4513] block border-t-2 border-[#d4c5a9] pt-4"
            dateTime={data.date}
          >
            📅 Published:{" "}
            {new Date(data.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        )}
      </header>

      <div className="prose prose-lg max-w-none border-2 border-[#d4c5a9] p-8 bg-[#fdfbf7] leading-relaxed">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>

      <footer className="mt-8 border-t-2 border-[#8b4513] pt-8 text-center">
        <p className="text-sm text-[#5a5a5a] mb-4">
          🔧 Part of The Classics of Web digital archive
        </p>
        <a
          href="/evolution"
          className="inline-block px-6 py-3 bg-[#4a6fa5] text-[#f5f1e8] border-2 border-[#2c4a6b] hover:bg-[#5a7fb5] transition-all font-bold"
        >
          ← Back to All Evolution Articles
        </a>
      </footer>
    </article>
  );
}
