import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  href: string;
  date?: string;
}

export default function Card({ title, description, href, date }: CardProps) {
  return (
    <Link
      href={href}
      className="block p-6 border-3 border-[#8b4513] bg-[#fdfbf7] hover:bg-[#f5f1e8] shadow-[4px_4px_0px_0px_rgba(139,69,19,0.4)] hover:shadow-[6px_6px_0px_0px_rgba(139,69,19,0.6)] transition-all hover:-translate-y-1"
    >
      <h3 className="text-xl font-bold mb-3 border-b-2 border-[#d4c5a9] pb-2">
        {title}
      </h3>
      <p className="leading-relaxed mb-3 text-[#2b2b2b]">{description}</p>
      {date && (
        <time className="text-sm text-[#8b4513] font-bold block mt-4 pt-2 border-t border-[#d4c5a9]" dateTime={date}>
          📅 {new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      )}
      <div className="mt-4 text-[#8b4513] font-bold">
        → Read More
      </div>
    </Link>
  );
}
