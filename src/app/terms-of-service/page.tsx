import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "PixelTools terms of service — terms and conditions for using our free online image tools.",
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-6">
        Terms of Service
      </h1>
      <p className="text-sm text-[var(--color-text-light)] mb-8">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose prose-lg max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-3">1. Acceptance of Terms</h2>
          <p className="text-[var(--color-text-light)]">
            By accessing and using PixelTools (&quot;the Service&quot;), you agree to be bound by these Terms of Service. 
            If you do not agree, please do not use the Service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. Description of Service</h2>
          <p className="text-[var(--color-text-light)]">
            PixelTools provides free, browser-based image editing tools. All processing occurs locally on your 
            device. We do not upload, store, or have access to your images.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. Use of Service</h2>
          <p className="text-[var(--color-text-light)] mb-3">You agree to:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--color-text-light)]">
            <li>Use the Service only for lawful purposes</li>
            <li>Not attempt to reverse engineer, modify, or exploit the Service</li>
            <li>Not use automated tools to scrape or overload the Service</li>
            <li>Not use the Service to process illegal or harmful content</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Intellectual Property</h2>
          <p className="text-[var(--color-text-light)]">
            You retain full ownership of all images you process using PixelTools. We make no claim to your content. 
            The PixelTools brand, code, and design are owned by us and protected by applicable laws.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">5. Disclaimer of Warranties</h2>
          <p className="text-[var(--color-text-light)]">
            The Service is provided &quot;as is&quot; without warranties of any kind. We do not guarantee that the tools 
            will produce specific results, be error-free, or be available at all times. Image processing results 
            depend on your browser, device, and the input image.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">6. Limitation of Liability</h2>
          <p className="text-[var(--color-text-light)]">
            PixelTools shall not be liable for any indirect, incidental, or consequential damages arising from 
            your use of the Service. This includes, but is not limited to, loss of data, loss of profits, or 
            damage to your images.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">7. Advertising</h2>
          <p className="text-[var(--color-text-light)]">
            The Service may display advertisements from third-party providers (Google AdSense). These ads help 
            keep the Service free. Ad content is determined by the ad provider and is not endorsed by PixelTools.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Changes to Terms</h2>
          <p className="text-[var(--color-text-light)]">
            We may update these terms at any time. Continued use of the Service after changes constitutes 
            acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">9. Contact</h2>
          <p className="text-[var(--color-text-light)]">
            Questions about these terms?{" "}
            <a href="/contact" className="text-[var(--color-primary)] hover:underline">Contact us</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
