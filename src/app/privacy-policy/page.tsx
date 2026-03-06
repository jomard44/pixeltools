import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "PixelTools privacy policy — learn how we protect your data and images.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-6">
        Privacy Policy
      </h1>
      <p className="text-sm text-[var(--color-text-light)] mb-8">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <div className="prose prose-lg max-w-none space-y-8">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-emerald-800 mb-2">🔒 The Short Version</h2>
          <p className="text-emerald-700">
            Your images are processed entirely in your browser. We never upload, store, or transmit your images to any server. 
            Your files never leave your device.
          </p>
        </div>

        <section>
          <h2 className="text-xl font-bold mb-3">1. Image Processing</h2>
          <p className="text-[var(--color-text-light)]">
            All image processing on PixelTools is performed client-side using web browser APIs (HTML5 Canvas, 
            FileReader, etc.). Your images are loaded into your browser&apos;s memory and processed locally on your 
            device. No image data is ever uploaded to our servers or any third-party service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. Information We Collect</h2>
          <p className="text-[var(--color-text-light)] mb-3">We may collect limited, non-personal information to improve our service:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--color-text-light)]">
            <li><strong>Analytics data:</strong> Page views, tool usage patterns, browser type, and device type (via Vercel Analytics)</li>
            <li><strong>Cookies:</strong> Essential cookies for site functionality and your cookie consent preference</li>
          </ul>
          <p className="text-[var(--color-text-light)] mt-3">
            We do <strong>NOT</strong> collect: your images, personal information, email addresses (unless you contact us), 
            or any file data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. Third-Party Services</h2>
          <p className="text-[var(--color-text-light)] mb-3">We use the following third-party services:</p>
          <ul className="list-disc list-inside space-y-2 text-[var(--color-text-light)]">
            <li><strong>Google AdSense:</strong> Displays advertisements. Google may use cookies to serve ads based on your browsing history. <a href="https://policies.google.com/privacy" className="text-[var(--color-primary)] hover:underline" target="_blank" rel="noopener">Google Privacy Policy</a></li>
            <li><strong>Vercel Analytics:</strong> Privacy-focused analytics. <a href="https://vercel.com/docs/analytics/privacy-policy" className="text-[var(--color-primary)] hover:underline" target="_blank" rel="noopener">Vercel Privacy Policy</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Cookies</h2>
          <p className="text-[var(--color-text-light)]">
            We use essential cookies to remember your cookie consent preference. Third-party advertising partners 
            (Google AdSense) may use cookies to serve personalized ads. You can manage cookie preferences through 
            your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">5. Data Retention</h2>
          <p className="text-[var(--color-text-light)]">
            Since we do not collect or store your images, there is no image data to retain. Analytics data is 
            retained according to our analytics provider&apos;s retention policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">6. Your Rights</h2>
          <p className="text-[var(--color-text-light)]">
            You have the right to: access any personal data we hold (we hold none), request deletion, opt out of 
            analytics tracking, and manage cookie preferences through your browser.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">7. Contact</h2>
          <p className="text-[var(--color-text-light)]">
            If you have questions about this privacy policy, please{" "}
            <a href="/contact" className="text-[var(--color-primary)] hover:underline">contact us</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
