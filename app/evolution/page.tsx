import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Card from "@/components/Card";

export default function EvolutionPage() {
  const evolutionDirectory = path.join(process.cwd(), "content/evolution");
  const fileNames = fs.existsSync(evolutionDirectory)
    ? fs.readdirSync(evolutionDirectory)
    : [];

  const evolutions = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(evolutionDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || "",
        date: data.date || "",
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <header className="mb-12 border-4 border-[#8b4513] p-8 bg-[#fdfbf7] shadow-[6px_6px_0px_0px_rgba(139,69,19,0.3)]">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">⚡</span>
          <h1 className="text-4xl font-bold">Evolution of the Web</h1>
        </div>
        <p className="text-lg leading-relaxed border-t-2 border-[#d4c5a9] pt-4">
          How web technologies evolved from simple HTML to modern frameworks.
          Understanding the problems that existed before, and why today&apos;s
          tools and abstractions were created.
        </p>
      </header>

      {evolutions.length === 0 ? (
        <div className="border-2 border-[#8b4513] p-8 bg-[#fdfbf7] text-center">
          <p className="text-[#5a5a5a] italic">
            No evolution articles yet. Be the first to contribute!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {evolutions.map((evolution) => (
            <Card
              key={evolution.slug}
              title={evolution.title}
              description={evolution.description}
              href={`/evolution/${evolution.slug}`}
              date={evolution.date}
            />
          ))}
        </div>
      )}
    </div>
  );
}
