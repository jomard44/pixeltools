import Link from "next/link";

interface RelatedTool {
  name: string;
  href: string;
  description: string;
}

export default function RelatedTools({
  tools,
}: {
  tools: RelatedTool[];
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-5">
      <h3 className="font-bold text-[var(--color-primary)] mb-3">
        Related Tools
      </h3>
      <ul className="space-y-3">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block group hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors"
            >
              <span className="font-medium text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                {tool.name}
              </span>
              <span className="block text-xs text-[var(--color-text-light)] mt-0.5">
                {tool.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
