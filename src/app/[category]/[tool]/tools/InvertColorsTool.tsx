"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function InvertColorsTool() {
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
    ctx.filter = "invert(100%)";
    ctx.drawImage(originalImage, 0, 0);
    ctx.filter = "none";
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, outputUrl]);

  return (
    <ToolLayout
      title="Invert Colors"
      description="Invert all colors in your image to create a negative effect. Each color is replaced with its opposite."
      breadcrumbs={[{ name: "Colors", href: "/colors" }, { name: "Invert Colors" }]}
      howItWorks="Each pixel's RGB values are subtracted from 255, creating the photographic negative. White becomes black, red becomes cyan, blue becomes yellow, etc."
      faq={[
        { question: "Can I invert it back?", answer: "Yes! Inverting an already-inverted image returns the original." },
      ]}
      relatedTools={[
        { name: "Photo Filters", href: "/effects/photo-filters", description: "More effects" },
        { name: "Black & White", href: "/effects/black-and-white", description: "B&W conversion" },
        { name: "Color Picker", href: "/colors/color-picker-from-image", description: "Pick colors" },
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
          <button onClick={apply} className="tool-btn">Invert Colors</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div><p className="text-xs font-medium mb-1 text-center">Original</p><img src={originalImage.src} alt="Original" className="max-w-full max-h-36 rounded-lg mx-auto" /></div>
                <div><p className="text-xs font-medium mb-1 text-center">Inverted</p><img src={outputUrl} alt="Inverted" className="max-w-full max-h-36 rounded-lg mx-auto" /></div>
              </div>
              <a href={outputUrl} download={`inverted-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
