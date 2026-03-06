"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function SharpenImageTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [amount, setAmount] = useState(1);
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
    ctx.drawImage(originalImage, 0, 0);
    const imageData = ctx.getImageData(0, 0, w, h);
    const src = new Uint8ClampedArray(imageData.data);
    const data = imageData.data;
    // Unsharp mask: original + amount * (original - blurred)
    // Approximated with a simple 3x3 sharpen convolution kernel
    const kernel = [0, -amount, 0, -amount, 1 + 4 * amount, -amount, 0, -amount, 0];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        for (let c = 0; c < 3; c++) {
          let val = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              val += src[((y + ky) * w + (x + kx)) * 4 + c] * kernel[(ky + 1) * 3 + (kx + 1)];
            }
          }
          data[(y * w + x) * 4 + c] = Math.min(255, Math.max(0, val));
        }
      }
    }
    ctx.putImageData(imageData, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, amount, outputUrl]);

  return (
    <ToolLayout
      title="Sharpen Image"
      description="Enhance image sharpness and bring out fine details. Great for blurry or soft photos."
      breadcrumbs={[{ name: "Effects", href: "/effects" }, { name: "Sharpen Image" }]}
      howItWorks="Uses an unsharp mask convolution kernel to enhance edges and fine details. The amount slider controls the intensity of the sharpening effect."
      faq={[
        { question: "Will over-sharpening damage the image?", answer: "Too much sharpening can create halo artifacts around edges. Start with a low amount and increase gradually." },
      ]}
      relatedTools={[
        { name: "Blur Image", href: "/effects/blur-image", description: "Blur effect" },
        { name: "Brightness & Contrast", href: "/effects/brightness-contrast", description: "Adjust lighting" },
        { name: "Photo Filters", href: "/effects/photo-filters", description: "Apply filters" },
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
            <label className="block text-sm font-medium mb-2">Sharpness Amount: {amount.toFixed(1)}</label>
            <input type="range" min={0.1} max={5} step={0.1} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Subtle</span><span>Strong</span></div>
          </div>
          <button onClick={apply} className="tool-btn">Sharpen Image</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Sharpened" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`sharpened-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
