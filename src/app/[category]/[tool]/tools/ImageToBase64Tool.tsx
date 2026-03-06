"use client";

import { useState, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageToBase64Tool() {
  const [base64, setBase64] = useState("");
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);

  const handleImageLoad = useCallback((_img: HTMLImageElement, file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setBase64(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const copy = () => {
    navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      title="Image to Base64 Converter"
      description="Convert any image to a Base64 encoded string for embedding directly in HTML, CSS, or JavaScript."
      breadcrumbs={[{ name: "Convert", href: "/convert" }, { name: "Image to Base64" }]}
      howItWorks={`Base64 encoding converts binary image data into a text string. This string can be used directly in HTML <img> tags, CSS background-image properties, or JavaScript code — no separate file needed.`}
      faq={[
        { question: "When should I use Base64 images?", answer: "Base64 is ideal for small icons, logos, and images under 10KB that you want to inline in HTML/CSS to reduce HTTP requests." },
        { question: "Is Base64 larger than the original?", answer: "Yes, Base64 encoding increases file size by approximately 33%. Use it only for small images." },
      ]}
      relatedTools={[
        { name: "Base64 to Image", href: "/convert/base64-to-image", description: "Convert Base64 back to image" },
        { name: "Favicon Generator", href: "/utility/favicon-generator", description: "Generate favicons" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress before encoding" },
      ]}
    >
      {!base64 ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium">{fileName}</span>
            <button onClick={() => setBase64("")} className="text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Clear</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Base64 String ({(base64.length / 1024).toFixed(1)} KB)</label>
            <textarea readOnly value={base64} rows={6} className="tool-input font-mono text-xs break-all" />
          </div>
          <button onClick={copy} className="tool-btn">{copied ? "Copied!" : "Copy to Clipboard"}</button>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs font-medium mb-2">HTML Usage:</p>
            <code className="text-xs text-[var(--color-text-light)] break-all">{`<img src="${base64.slice(0, 50)}..." />`}</code>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
