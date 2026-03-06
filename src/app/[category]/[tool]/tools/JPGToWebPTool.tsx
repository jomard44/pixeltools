"use client";
import FormatConverter from "./FormatConverter";

export default function JPGToWebPTool() {
  return (
    <FormatConverter
      title="JPG to WebP Converter"
      description="Convert JPG images to modern WebP format for better web performance and smaller file sizes."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "JPG to WebP" }]}
      outputMime="image/webp"
      outputExt="webp"
      quality={0.9}
      howItWorks={`WebP provides superior compression compared to JPEG. Converting your JPG to WebP can reduce file size by 25-34% at equivalent quality. This is ideal for web optimization.`}
      faq={[
        { question: "Why use WebP instead of JPG?", answer: "WebP files are 25-34% smaller than equivalent JPEGs, leading to faster page loads and lower bandwidth usage." },
      ]}
      relatedTools={[
        { name: "WebP to JPG", href: "/convert/webp-to-jpg", description: "Convert back to JPG" },
        { name: "PNG to WebP", href: "/convert/png-to-webp", description: "Convert PNG to WebP" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
      ]}
    />
  );
}
