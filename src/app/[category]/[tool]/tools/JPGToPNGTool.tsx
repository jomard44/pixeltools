"use client";
import FormatConverter from "./FormatConverter";

export default function JPGToPNGTool() {
  return (
    <FormatConverter
      title="JPG to PNG Converter"
      description="Convert JPG images to PNG format with lossless quality and transparency support."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "JPG to PNG" }]}
      outputMime="image/png"
      outputExt="png"
      howItWorks={`This tool re-encodes your JPEG image as a PNG file. PNG is lossless, so no additional quality loss occurs during conversion. The resulting file may be larger since PNG uses lossless compression.`}
      faq={[
        { question: "Will the file be larger?", answer: "Usually yes. PNG uses lossless compression which preserves every pixel but results in larger files compared to JPEG." },
        { question: "Will converting to PNG improve quality?", answer: "No. Converting from JPG to PNG won't restore quality lost during JPEG compression. It just prevents further quality loss in future edits." },
      ]}
      relatedTools={[
        { name: "PNG to JPG", href: "/convert/png-to-jpg", description: "Convert back to JPG" },
        { name: "JPG to WebP", href: "/convert/jpg-to-webp", description: "Convert to WebP format" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
      ]}
    />
  );
}
