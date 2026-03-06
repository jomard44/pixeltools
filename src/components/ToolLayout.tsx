import Breadcrumbs from "./Breadcrumbs";
import AdUnit from "./AdUnit";
import RelatedTools from "./RelatedTools";

interface ToolLayoutProps {
  title: string;
  description: string;
  breadcrumbs: { name: string; href?: string }[];
  faq?: { question: string; answer: string }[];
  relatedTools?: { name: string; href: string; description: string }[];
  children: React.ReactNode;
  howItWorks?: string;
}

export default function ToolLayout({
  title,
  description,
  breadcrumbs,
  faq,
  relatedTools,
  children,
  howItWorks,
}: ToolLayoutProps) {
  const faqJsonLd = faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={breadcrumbs} />

      {/* Top ad */}
      <AdUnit slot="top-leaderboard" format="horizontal" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
            {title}
          </h1>
          <p className="text-[var(--color-text-light)] text-lg mb-4">
            {description}
          </p>

          {/* Privacy badge */}
          <div className="flex items-center gap-2 text-sm text-[var(--color-success)] mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Your images never leave your device — 100% browser-based processing
          </div>

          {/* Tool widget */}
          <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 mb-8">
            {children}
          </div>

          {/* In-content ad */}
          <AdUnit slot="in-content" format="auto" />

          {/* How it works */}
          {howItWorks && (
            <section className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 mb-8">
              <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
                How Does This Work?
              </h2>
              <div className="prose prose-sm max-w-none text-[var(--color-text)]">
                <p className="whitespace-pre-line">{howItWorks}</p>
              </div>
            </section>
          )}

          {/* FAQ */}
          {faq && faq.length > 0 && (
            <section className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 mb-8">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
              />
              <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faq.map((f, i) => (
                  <details
                    key={i}
                    className="group border-b border-gray-100 pb-4 last:border-0"
                  >
                    <summary className="cursor-pointer font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors list-none flex items-center justify-between">
                      {f.question}
                      <svg
                        className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </summary>
                    <p className="mt-2 text-sm text-[var(--color-text-light)] leading-relaxed">
                      {f.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Disclaimer */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-sm text-indigo-800">
            <strong>Privacy Notice:</strong> All image processing happens
            directly in your browser. Your images are never uploaded to any
            server. PixelTools is free to use and supported by advertising.
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            <AdUnit slot="sidebar-rect" format="rectangle" />
            {relatedTools && relatedTools.length > 0 && (
              <RelatedTools tools={relatedTools} />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
