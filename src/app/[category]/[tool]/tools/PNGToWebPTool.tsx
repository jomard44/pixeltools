"use client";
import FormatConverter from "./FormatConverter";

export default function PNGToWebPTool() {
  return (
    <FormatConverter
      title="PNG to WebP Converter"
      description="Convert PNG images to WebP for smaller file sizes and faster web page loading."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "PNG to WebP" }]}
      outputMime="image/webp"
      outputExt="webp"
      quality={0.9}
      howItWorks={`WebP is Google's modern image format that provides superior compression. A PNG converted to WebP can be 25-35% smaller while maintaining similar quality. This tool uses your browser's native WebP encoding support.`}
      faq={[
        { question: "Is WebP supported everywhere?", answer: "WebP is supported by all modern browsers (Chrome, Firefox, Safari, Edge) and most modern software. Some older tools may not support it." },
        { question: "How much smaller will the file be?", answer: "Typically 25-35% smaller than the equivalent PNG, sometimes more for photographic content." },
      ]}
      relatedTools={[
        { name: "WebP to PNG", href: "/convert/webp-to-png", description: "Convert back to PNG" },
        { name: "JPG to WebP", href: "/convert/jpg-to-webp", description: "Convert JPG to WebP" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
      ]}
    />
  );
}
