"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function BlurImageTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [blurRadius, setBlurRadius] = useState(5);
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
    ctx.filter = `blur(${blurRadius}px)`;
    ctx.drawImage(originalImage, 0, 0);
    ctx.filter = "none";
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, blurRadius, outputUrl]);

  return (
    <ToolLayout
      title="Blur Image"
      description="Apply Gaussian blur to your images. Perfect for creating backgrounds, hiding sensitive information, or softening photos."
      breadcrumbs={[{ name: "Effects", href: "/effects" }, { name: "Blur Image" }]}
      howItWorks="This tool applies a CSS Gaussian blur filter to your image using the Canvas API. Adjust the blur radius to control the strength of the effect."
      faq={[
        { question: "Can I blur only part of the image?", answer: "This tool blurs the entire image. For partial blur, consider using the Image Cropper to isolate the section first." },
        { question: "What&apos;s the maximum blur?", answer: "You can set blur up to 50px, which creates a strong, abstract effect." },
      ]}
      relatedTools={[
        { name: "Pixelate Image", href: "/effects/pixelate-image", description: "Pixelation effect" },
        { name: "Photo Filters", href: "/effects/photo-filters", description: "Other filter effects" },
        { name: "Sharpen Image", href: "/effects/sharpen-image", description: "Opposite of blur" },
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
            <label className="block text-sm font-medium mb-2">Blur Radius: {blurRadius}px</label>
            <input type="range" min={1} max={50} value={blurRadius} onChange={(e) => setBlurRadius(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Subtle</span><span>Strong</span></div>
          </div>
          <button onClick={apply} className="tool-btn">Apply Blur</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Blurred" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`blurred-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
