import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About PixelTools",
  description: "Learn about PixelTools — free, private, browser-based image editing tools. No uploads, no servers, no accounts.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-6">
        About PixelTools
      </h1>

      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-lg text-[var(--color-text-light)]">
          PixelTools is a free collection of 40+ online image editing tools designed to be fast, private, and easy to use. 
          Every tool runs entirely in your browser — your images never leave your device.
        </p>

        <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-8 my-8">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-[var(--color-text-light)]">
            We believe image editing should be accessible to everyone, without requiring expensive software, 
            creating accounts, or uploading files to unknown servers. PixelTools provides professional-grade 
            image tools that work instantly in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
          <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 text-center">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="font-bold mb-2">100% Private</h3>
            <p className="text-sm text-[var(--color-text-light)]">
              All processing happens locally in your browser using the HTML5 Canvas API. 
              No uploads, no servers, no tracking.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold mb-2">Instant Results</h3>
            <p className="text-sm text-[var(--color-text-light)]">
              No waiting for uploads or server processing. Results appear instantly because 
              everything runs on your own device.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 text-center">
            <div className="text-4xl mb-3">💸</div>
            <h3 className="font-bold mb-2">Always Free</h3>
            <p className="text-sm text-[var(--color-text-light)]">
              No subscriptions, no limits, no hidden fees. All 40+ tools are completely free 
              with no watermarks on your output.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-8 my-8">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <p className="text-[var(--color-text-light)] mb-4">
            PixelTools uses modern web technologies — specifically the HTML5 Canvas API — to process 
            images directly in your web browser. When you upload an image:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-[var(--color-text-light)]">
            <li>The image is loaded into your browser&apos;s memory (it never leaves your device)</li>
            <li>Processing is done using the Canvas 2D rendering context</li>
            <li>The result is generated as a downloadable file from your browser</li>
            <li>When you close the tab, the image data is gone — nothing is stored</li>
          </ol>
        </div>

        <div className="text-center mt-8">
          <Link href="/" className="tool-btn inline-block px-8 py-3">
            Explore All Tools →
          </Link>
        </div>
      </div>
    </div>
  );
}
