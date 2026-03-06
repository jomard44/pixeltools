"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function Base64ToImageTool() {
  const [base64, setBase64] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  const convert = () => {
    setError("");
    let src = base64.trim();
    if (!src.startsWith("data:image")) {
      src = `data:image/png;base64,${src}`;
    }
    const img = new Image();
    img.onload = () => setImageUrl(src);
    img.onerror = () => setError("Invalid Base64 string. Please check your input.");
    img.src = src;
  };

  return (
    <ToolLayout
      title="Base64 to Image Converter"
      description="Convert a Base64 encoded string back into a downloadable image file."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "Base64 to Image" }]}
      howItWorks={`Paste a Base64 encoded image string (with or without the data URI prefix) and this tool will decode it back into a viewable, downloadable image.`}
      faq={[
        { question: "What format is the output?", answer: "The output format matches what's encoded in the Base64 string (PNG, JPEG, WebP, etc.)." },
      ]}
      relatedTools={[
        { name: "Image to Base64", href: "/convert/image-to-base64", description: "Convert image to Base64" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
      ]}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Paste Base64 String</label>
          <textarea value={base64} onChange={(e) => setBase64(e.target.value)} rows={6} className="tool-input font-mono text-xs" placeholder="data:image/png;base64,iVBORw0KGgo..." />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button onClick={convert} className="tool-btn" disabled={!base64.trim()}>Convert to Image</button>
        {imageUrl && (
          <div className="tool-result text-center">
            <img src={imageUrl} alt="Decoded" className="max-w-full max-h-64 rounded-lg mx-auto mb-4" />
            <a href={imageUrl} download="decoded-image.png" className="tool-btn-success inline-block px-8">Download Image</a>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
