import Link from "next/link";
import {
  getToolsByCategory,
  getCategoryBySlug,
  categories,
} from "@/lib/tools";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdUnit from "@/components/AdUnit";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Params = Promise<{ category: string }>;

export async function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: `Free Online ${cat.name} Image Tools`,
    description: cat.description,
    openGraph: {
      title: `${cat.name} Image Tools | PixelTools`,
      description: cat.description,
    },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const catTools = getToolsByCategory(category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ name: cat.name }]} />

      <AdUnit slot="category-top" format="horizontal" />

      <div className="text-center mb-10">
        <div className="text-5xl mb-4">{cat.icon}</div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
          {cat.name} Tools
        </h1>
        <p className="text-[var(--color-text-light)] text-lg max-w-2xl mx-auto">
          {cat.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {catTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/${category}/${tool.slug}`}
            className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
          >
            <div className="text-3xl mb-3">{tool.icon}</div>
            <h2 className="text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
              {tool.name}
            </h2>
            <p className="text-sm text-[var(--color-text-light)] mt-2">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-8 mb-8">
        <h2 className="text-xl font-bold mb-4">About {cat.name} Tools</h2>
        <p className="text-[var(--color-text-light)] leading-relaxed">
          PixelTools offers free online {cat.name.toLowerCase()} tools that work entirely in your browser. 
          No uploads, no servers, no accounts needed — your images never leave your device. 
          All {catTools.length} tools in this category process images using the HTML5 Canvas API 
          for instant, private results.
        </p>
      </div>

      <AdUnit slot="category-bottom" format="horizontal" />
    </div>
  );
}
