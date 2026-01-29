import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Card from "@/components/Card";

export default function StoriesPage() {
  const storiesDirectory = path.join(process.cwd(), "content/stories");
  const fileNames = fs.existsSync(storiesDirectory)
    ? fs.readdirSync(storiesDirectory)
    : [];

  const stories = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(storiesDirectory, fileName);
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
          <span className="text-4xl">📚</span>
          <h1 className="text-4xl font-bold">Stories from the Classic Web</h1>
        </div>
        <p className="text-lg leading-relaxed border-t-2 border-[#d4c5a9] pt-4">
          Real-world problems engineers faced in the early web days.
          Debugging nightmares, architectural decisions, and legendary incidents
          that shaped how we build today.
        </p>
      </header>

      {stories.length === 0 ? (
        <div className="border-2 border-[#8b4513] p-8 bg-[#fdfbf7] text-center">
          <p className="text-[#5a5a5a] italic">
            No stories yet. Be the first to contribute!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {stories.map((story) => (
            <Card
              key={story.slug}
              title={story.title}
              description={story.description}
              href={`/stories/${story.slug}`}
              date={story.date}
            />
          ))}
        </div>
      )}
    </div>
  );
}
