"use client";
import FormatConverter from "./FormatConverter";

export default function WebPToPNGTool() {
  return (
    <FormatConverter
      title="WebP to PNG Converter"
      description="Convert WebP images to widely-supported PNG format. Perfect for compatibility with older software."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "WebP to PNG" }]}
      outputMime="image/png"
      outputExt="png"
      howItWorks={`WebP is a modern format by Google that's not supported by all software. This tool converts WebP to the universally-supported PNG format using your browser's built-in image decoding.`}
      faq={[
        { question: "Why convert WebP to PNG?", answer: "While WebP produces smaller files, some older software, email clients, and platforms don't support it. PNG is universally compatible." },
        { question: "Will the file size increase?", answer: "Usually yes, since PNG uses lossless compression. But you gain universal compatibility." },
      ]}
      relatedTools={[
        { name: "WebP to JPG", href: "/convert/webp-to-jpg", description: "Convert WebP to JPG instead" },
        { name: "PNG to WebP", href: "/convert/png-to-webp", description: "Convert back to WebP" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
      ]}
    />
  );
}
