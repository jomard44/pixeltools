"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function RoundCornersTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [radius, setRadius] = useState(20);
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
    ctx.clearRect(0, 0, w, h);
    const r = Math.min(radius, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(w - r, 0);
    ctx.quadraticCurveTo(w, 0, w, r);
    ctx.lineTo(w, h - r);
    ctx.quadraticCurveTo(w, h, w - r, h);
    ctx.lineTo(r, h);
    ctx.quadraticCurveTo(0, h, 0, h - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, radius, outputUrl]);

  return (
    <ToolLayout
      title="Round Corners"
      description="Add rounded corners to any image for a polished, modern look. Output as transparent PNG."
      breadcrumbs={[{ name: "Edit", href: "/edit" }, { name: "Round Corners" }]}
      howItWorks="Clips the image to a rounded rectangle path and exports as PNG with transparent corners. Adjust the corner radius to control the roundness."
      faq={[
        { question: "Are the corners transparent?", answer: "Yes! The output is a PNG with transparent rounded corners." },
        { question: "Can I make a perfect circle?", answer: "Set the radius to its maximum value on a square image to get a circle. Or use the Profile Picture Maker tool." },
      ]}
      relatedTools={[
        { name: "Profile Picture Maker", href: "/resize/profile-picture-maker", description: "Circular crop" },
        { name: "Add Border", href: "/edit/add-border", description: "Add a border" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize images" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover" style={{ borderRadius: `${Math.min(radius, 32)}px` }} />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Corner Radius: {radius}px</label>
            <input type="range" min={1} max={200} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Slight</span><span>Circle</span></div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[10, 20, 40, 60, 100, 200].map((r) => (
              <button key={r} onClick={() => setRadius(r)} className={`px-3 py-1.5 rounded text-xs border transition ${radius === r ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>{r}px</button>
            ))}
          </div>
          <button onClick={apply} className="tool-btn">Apply Rounded Corners</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Crect%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23ccc%22/%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23ccc%22/%3E%3C/svg%3E')] rounded-lg p-4 mb-4">
                <img src={outputUrl} alt="Rounded" className="max-w-full max-h-48 mx-auto" />
              </div>
              <a href={outputUrl} download={`rounded-${originalFile?.name?.replace(/\.\w+$/, "")}.png`} className="tool-btn-success block text-center">Download PNG</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
