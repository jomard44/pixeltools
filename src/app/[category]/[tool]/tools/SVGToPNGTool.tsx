"use client";
import FormatConverter from "./FormatConverter";

export default function SVGToPNGTool() {
  return (
    <FormatConverter
      title="SVG to PNG Converter"
      description="Convert SVG vector graphics to PNG raster images at any resolution."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "SVG to PNG" }]}
      outputMime="image/png"
      outputExt="png"
      howItWorks={`SVG files are vector graphics that scale infinitely but can't be used everywhere. This tool renders the SVG at its natural resolution and exports it as a PNG raster image.`}
      faq={[
        { question: "Can I control the output size?", answer: "The PNG is rendered at the SVG's native dimensions. For custom sizes, use the Image Resizer after converting." },
        { question: "Will quality be affected?", answer: "The SVG is rasterized at its natural resolution. For larger outputs, resize the SVG before converting or use the Image Resizer afterward." },
      ]}
      relatedTools={[
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize after converting" },
        { name: "PNG to JPG", href: "/convert/png-to-jpg", description: "Then convert PNG to JPG" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress the output" },
      ]}
    />
  );
}
