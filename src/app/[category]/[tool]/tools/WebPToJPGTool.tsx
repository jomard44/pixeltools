"use client";
import FormatConverter from "./FormatConverter";

export default function WebPToJPGTool() {
  return (
    <FormatConverter
      title="WebP to JPG Converter"
      description="Convert WebP images to JPG format for universal compatibility and easy sharing."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "WebP to JPG" }]}
      outputMime="image/jpeg"
      outputExt="jpg"
      quality={0.92}
      howItWorks={`This tool decodes your WebP image and re-encodes it as a JPEG file at high quality. JPEG is supported everywhere — email, social media, all devices and software.`}
      faq={[
        { question: "Will I lose quality?", answer: "There's minimal quality loss at the default 92% quality setting. The difference is visually imperceptible for most images." },
      ]}
      relatedTools={[
        { name: "WebP to PNG", href: "/convert/webp-to-png", description: "Convert to PNG instead" },
        { name: "JPG to WebP", href: "/convert/jpg-to-webp", description: "Convert back to WebP" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Adjust compression" },
      ]}
    />
  );
}
