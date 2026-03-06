"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

const SIZES = [16, 32, 48, 64, 128, 192, 256];

export default function FaviconGeneratorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [selectedSize, setSelectedSize] = useState(32);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const generate = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = selectedSize;
    canvas.height = selectedSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    // Crop to square from center
    const src = originalImage;
    const min = Math.min(src.naturalWidth, src.naturalHeight);
    const sx = (src.naturalWidth - min) / 2;
    const sy = (src.naturalHeight - min) / 2;
    ctx.drawImage(src, sx, sy, min, min, 0, 0, selectedSize, selectedSize);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, selectedSize, outputUrl]);

  return (
    <ToolLayout
      title="Favicon Generator"
      description="Convert any image to a favicon. Choose from standard sizes (16x16 to 256x256) and download as PNG."
      breadcrumbs={[{ name: "Utility", href: "/utility" }, { name: "Favicon Generator" }]}
      howItWorks="Crops your image to a square from the center, then resizes it to the selected favicon dimensions with high-quality smoothing. Output is a square PNG ready for use as a favicon."
      faq={[
        { question: "What size should I use?", answer: "32x32 is the standard browser favicon size. Use 192x192 for Android home screen icons and 256x256 for Windows tiles." },
        { question: "How do I add the favicon to my website?", answer: "Place the PNG in your site root and add: <link rel=\"icon\" href=\"/favicon.png\" type=\"image/png\">" },
      ]}
      relatedTools={[
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize to any size" },
        { name: "Profile Picture Maker", href: "/resize/profile-picture-maker", description: "Circular avatars" },
        { name: "Round Corners", href: "/edit/round-corners", description: "Rounded favicon" },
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
            <label className="block text-sm font-medium mb-2">Favicon Size</label>
            <div className="flex gap-2 flex-wrap">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSelectedSize(s)} className={`px-3 py-2 rounded-lg text-sm border-2 transition ${selectedSize === s ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>{s}×{s}</button>
              ))}
            </div>
          </div>
          <button onClick={generate} className="tool-btn">Generate Favicon</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="flex items-center justify-center gap-6 mb-4">
                <div className="text-center">
                  <div className="bg-gray-100 p-4 rounded-lg inline-block mb-2">
                    <img src={outputUrl} alt="Favicon" style={{ width: selectedSize, height: selectedSize, imageRendering: selectedSize <= 32 ? "pixelated" : "auto" }} />
                  </div>
                  <p className="text-xs text-[var(--color-text-light)]">Actual size</p>
                </div>
                <div className="text-center">
                  <div className="bg-gray-100 p-4 rounded-lg inline-block mb-2">
                    <img src={outputUrl} alt="Favicon preview" className="w-16 h-16" />
                  </div>
                  <p className="text-xs text-[var(--color-text-light)]">Preview (scaled)</p>
                </div>
              </div>
              <a href={outputUrl} download={`favicon-${selectedSize}x${selectedSize}.png`} className="tool-btn-success block text-center">Download Favicon</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
