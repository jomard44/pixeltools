import Link from "next/link";

const footerLinks = {
  "Popular Tools": [
    { name: "Image Compressor", href: "/compress/image-compressor" },
    { name: "Image Resizer", href: "/resize/image-resizer" },
    { name: "PNG to JPG", href: "/convert/png-to-jpg" },
    { name: "Background Remover", href: "/background/background-remover" },
    { name: "Photo Filters", href: "/effects/photo-filters" },
  ],
  Categories: [
    { name: "Compress", href: "/compress" },
    { name: "Resize", href: "/resize" },
    { name: "Convert", href: "/convert" },
    { name: "Effects", href: "/effects" },
    { name: "Utility", href: "/utility" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              PixelTools
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Free online image editing tools — compress, resize, convert, and
              edit images right in your browser. No uploads, 100% private.
            </p>
            <div className="mt-4 flex items-center gap-2 text-white/50 text-xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Your images never leave your device
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/90">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/20 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} PixelTools. All rights reserved.
          </p>
          <p className="text-white/50 text-xs max-w-xl text-center sm:text-right">
            PixelTools processes all images in your browser. Your files are
            never uploaded to any server. Tools are provided as-is for
            personal use.
          </p>
        </div>
      </div>
    </footer>
  );
}
