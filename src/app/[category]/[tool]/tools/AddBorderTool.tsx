"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function AddBorderTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [borderWidth, setBorderWidth] = useState(20);
  const [borderColor, setBorderColor] = useState("#000000");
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
    canvas.width = w + borderWidth * 2;
    canvas.height = h + borderWidth * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = borderColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(originalImage, borderWidth, borderWidth);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, borderWidth, borderColor, outputUrl]);

  const presetColors = ["#000000", "#FFFFFF", "#FF0000", "#0000FF", "#FFD700", "#333333", "#4F46E5", "#EC4899"];

  return (
    <ToolLayout
      title="Add Border to Image"
      description="Add a solid color border or frame around any image. Perfect for social media posts, prints, and presentations."
      breadcrumbs={[{ name: "Edit", href: "/edit" }, { name: "Add Border" }]}
      howItWorks="Creates a new canvas that is larger than the original image by the border width on each side. The border area is filled with your chosen color, and the original image is drawn centered."
      faq={[
        { question: "Can I use a custom color?", answer: "Yes! Pick any color using the color picker or preset swatches." },
      ]}
      relatedTools={[
        { name: "Round Corners", href: "/edit/round-corners", description: "Round the corners" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize images" },
        { name: "Image Cropper", href: "/resize/image-cropper", description: "Crop images" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" style={{ border: `3px solid ${borderColor}` }} />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Border Width: {borderWidth}px</label>
            <input type="range" min={1} max={100} value={borderWidth} onChange={(e) => setBorderWidth(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Border Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer" />
              <div className="flex gap-2 flex-wrap">
                {presetColors.map((c) => (
                  <button key={c} onClick={() => setBorderColor(c)} className={`w-8 h-8 rounded-full border-2 transition ${borderColor === c ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30" : "border-gray-300"}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
          <button onClick={apply} className="tool-btn">Add Border</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Bordered" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`bordered-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
