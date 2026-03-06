"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ColorPaletteGeneratorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [palette, setPalette] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    // Extract palette
    const canvas = document.createElement("canvas");
    const size = 100; // sample at lower res for speed
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    // Simple k-means-like quantization
    const buckets: Map<string, number> = new Map();
    for (let i = 0; i < data.length; i += 16) { // sample every 4th pixel
      const r = Math.round(data[i] / 32) * 32;
      const g = Math.round(data[i + 1] / 32) * 32;
      const b = Math.round(data[i + 2] / 32) * 32;
      const key = `${r},${g},${b}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
    const sorted = [...buckets.entries()].sort((a, b) => b[1] - a[1]);
    const colors: string[] = [];
    for (const [key] of sorted) {
      const [r, g, b] = key.split(",").map(Number);
      const hex = `#${[r, g, b].map((c) => Math.min(255, c).toString(16).padStart(2, "0")).join("")}`;
      // Skip colors too close to existing ones
      const tooClose = colors.some((c) => {
        const [cr, cg, cb] = [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
        return Math.abs(r - cr) + Math.abs(g - cg) + Math.abs(b - cb) < 80;
      });
      if (!tooClose) colors.push(hex);
      if (colors.length >= 8) break;
    }
    setPalette(colors);
  }, []);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 1500);
  };

  const copyAll = () => {
    const text = palette.join(", ");
    navigator.clipboard.writeText(text);
    setCopied("all");
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <ToolLayout
      title="Color Palette Generator"
      description="Extract a beautiful color palette from any image. Get up to 8 dominant colors with HEX codes."
      breadcrumbs={[{ name: "Colors", href: "/colors" }, { name: "Color Palette Generator" }]}
      howItWorks="Analyzes the dominant colors in your image using color quantization. The algorithm samples pixels, groups similar colors into buckets, and returns the most frequent distinct colors."
      faq={[
        { question: "How many colors are extracted?", answer: "Up to 8 dominant, distinct colors from the image." },
        { question: "Can I use these colors for design?", answer: "Absolutely! The extracted HEX codes can be used in CSS, design tools, or any application that accepts color codes." },
      ]}
      relatedTools={[
        { name: "Color Picker", href: "/colors/color-picker-from-image", description: "Pick individual colors" },
        { name: "Invert Colors", href: "/colors/invert-colors", description: "Invert image colors" },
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
            <button onClick={() => { setOriginalImage(null); setPalette([]); }} className="ml-auto text-sm hover:text-red-500">✕ Clear</button>
          </div>
          {palette.length > 0 && (
            <div className="tool-result space-y-4">
              <div className="flex rounded-xl overflow-hidden h-24">
                {palette.map((c) => (
                  <button key={c} onClick={() => copy(c)} className="flex-1 transition hover:flex-[2] relative group" style={{ backgroundColor: c }}>
                    <span className="absolute inset-x-0 bottom-1 text-[10px] font-mono text-white opacity-0 group-hover:opacity-100 transition drop-shadow-lg text-center">{copied === c ? "Copied!" : c.toUpperCase()}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {palette.map((c) => (
                  <button key={c} onClick={() => copy(c)} className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:border-[var(--color-primary)] transition text-sm">
                    <div className="w-6 h-6 rounded flex-shrink-0 border" style={{ backgroundColor: c }} />
                    <span className="font-mono text-xs">{c.toUpperCase()}</span>
                    <span className="ml-auto text-xs">{copied === c ? "✓" : "📋"}</span>
                  </button>
                ))}
              </div>
              <button onClick={copyAll} className="tool-btn w-full">{copied === "all" ? "Copied All!" : "Copy All Colors"}</button>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
