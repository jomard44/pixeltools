"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function WhiteBackgroundMakerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const apply = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/jpeg", 0.95);
  }, [originalImage, outputUrl]);

  return (
    <ToolLayout
      title="White Background Maker"
      description="Replace any background with pure white. Perfect for product photos, e-commerce listings, and professional headshots."
      breadcrumbs={[{ name: "Background", href: "/background" }, { name: "White Background Maker" }]}
      howItWorks={`This tool places a white background behind your image, replacing any transparent areas with pure white. The result is a clean, white-background JPEG — ideal for Amazon, eBay, and other e-commerce platforms.

For best results, use an image that already has a transparent (PNG) background, or combine with the Background Remover first.`}
      faq={[
        { question: "Does this remove the existing background?", answer: "No — it replaces transparent areas with white. Use the Background Remover first if you need to remove a colored background." },
      ]}
      relatedTools={[
        { name: "Background Remover", href: "/background/background-remover", description: "Remove background first" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress the result" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize for your platform" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-24 h-24 object-cover rounded-lg" />
            <div><p className="font-medium text-sm">{originalFile?.name}</p></div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Remove</button>
          </div>
          <button onClick={apply} className="tool-btn">Add White Background</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Result" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`white-bg-${originalFile?.name?.replace(/\.\w+$/, "")}.jpg`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
