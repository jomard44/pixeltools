"use client";
import FormatConverter from "./FormatConverter";

export default function PNGToJPGTool() {
  return (
    <FormatConverter
      title="PNG to JPG Converter"
      description="Convert PNG images to JPG format. Reduces file size by removing transparency and applying JPEG compression."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "PNG to JPG" }]}
      outputMime="image/jpeg"
      outputExt="jpg"
      quality={0.92}
      howItWorks={`PNG files support transparency and use lossless compression, resulting in larger files. JPEG uses lossy compression, producing much smaller files ideal for photos and web use. This tool converts by drawing the PNG onto a white background canvas and encoding as JPEG at 92% quality.`}
      faq={[
        { question: "Will I lose transparency?", answer: "Yes. JPEG doesn't support transparency. Transparent areas will become white." },
        { question: "Why convert PNG to JPG?", answer: "JPG files are typically 5-10x smaller than PNG for photos, making them ideal for web use, email, and storage." },
      ]}
      relatedTools={[
        { name: "JPG to PNG", href: "/convert/jpg-to-png", description: "Convert JPG back to PNG" },
        { name: "PNG to WebP", href: "/convert/png-to-webp", description: "Convert to WebP for even smaller files" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress with quality control" },
      ]}
    />
  );
}
