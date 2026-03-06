import Link from "next/link";
import { categories, tools } from "@/lib/tools";
import AdUnit from "@/components/AdUnit";

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Free Online Image
            <br />
            <span className="text-[var(--color-accent-light)]">
              Editing Tools
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-4">
            Compress, resize, convert, crop, and edit images instantly in your
            browser. No uploads, no sign-ups — 100% private.
          </p>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm mb-10">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Your images never leave your device
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/compress/image-compressor"
              className="bg-white text-[var(--color-primary)] font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Compress Image
            </Link>
            <Link
              href="/resize/image-resizer"
              className="bg-white/10 border border-white/30 font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-colors"
            >
              Resize Image
            </Link>
            <Link
              href="/convert/png-to-jpg"
              className="bg-white/10 border border-white/30 font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-colors"
            >
              PNG to JPG
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdUnit slot="home-top" format="horizontal" />

        {/* Categories grid */}
        <section className="py-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-8 text-center">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-5 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group text-center"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-[var(--color-text-light)] mt-1 line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* All tools */}
        <section id="tools" className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-8 text-center">
            All Image Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.categorySlug}/${tool.slug}`}
                className="bg-white rounded-lg border border-[var(--color-border)] p-4 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{tool.icon}</span>
                  <div>
                    <h3 className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-[var(--color-text-light)] mt-1 line-clamp-2">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AdUnit slot="home-bottom" format="horizontal" />

        {/* Trust section */}
        <section className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8 text-center">
            Why Choose PixelTools?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">100% Private</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                All processing happens in your browser. Your images are never
                uploaded to any server — guaranteed privacy.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Instant & Free</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                No sign-ups, no watermarks, no limits. Just drop your image
                and get results in seconds — completely free.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[var(--color-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">40+ Pro Tools</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                Compress, resize, convert, crop, add effects, remove backgrounds,
                and more — everything you need in one place.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
