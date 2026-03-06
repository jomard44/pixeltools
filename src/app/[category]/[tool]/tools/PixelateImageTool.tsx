"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function PixelateImageTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [blockSize, setBlockSize] = useState(10);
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
    const w = originalImage.naturalWidth;
    const h = originalImage.naturalHeight;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Scale down then scale back up with nearest-neighbor
    const sw = Math.max(1, Math.floor(w / blockSize));
    const sh = Math.max(1, Math.floor(h / blockSize));
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(originalImage, 0, 0, sw, sh);
    ctx.drawImage(canvas, 0, 0, sw, sh, 0, 0, w, h);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, blockSize, outputUrl]);

  return (
    <ToolLayout
      title="Pixelate Image"
      description="Apply a pixelation effect to your images. Great for creating retro-style graphics or hiding sensitive content."
      breadcrumbs={[{ name: "Effects", href: "/effects" }, { name: "Pixelate Image" }]}
      howItWorks="The image is scaled down to a tiny resolution and then scaled back up without smoothing, creating the classic blocky pixel effect. A larger block size means bigger pixels and more pixelation."
      faq={[
        { question: "Can I pixelate just part of the image?", answer: "This tool pixelates the entire image. For partial pixelation, crop the area first, pixelate it, then combine." },
        { question: "Is this useful for privacy?", answer: "Yes! Pixelation can hide faces, license plates, and other sensitive information." },
      ]}
      relatedTools={[
        { name: "Blur Image", href: "/effects/blur-image", description: "Blur for privacy" },
        { name: "Photo Filters", href: "/effects/photo-filters", description: "More effects" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize images" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Block Size: {blockSize}px</label>
            <input type="range" min={2} max={50} value={blockSize} onChange={(e) => setBlockSize(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Fine</span><span>Chunky</span></div>
          </div>
          <button onClick={apply} className="tool-btn">Pixelate Image</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Pixelated" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`pixelated-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
