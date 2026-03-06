"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function GIFCompressorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(80);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [sizes, setSizes] = useState<{ before: number; after: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
    setSizes(null);
  }, []);

  const compress = useCallback(() => {
    if (!originalImage || !canvasRef.current || !originalFile) return;
    const canvas = canvasRef.current;
    // Reduce dimensions based on quality
    const scale = quality >= 80 ? 1 : quality >= 50 ? 0.8 : 0.6;
    canvas.width = Math.round(originalImage.naturalWidth * scale);
    canvas.height = Math.round(originalImage.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(originalImage, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
        setSizes({ before: originalFile.size, after: blob.size });
      }
    }, "image/webp", quality / 100);
  }, [originalImage, originalFile, quality, outputUrl]);

  return (
    <ToolLayout
      title="GIF Compressor"
      description="Reduce GIF file size by optimizing and converting to WebP. Maintain visual quality while dramatically reducing file size."
      breadcrumbs={[{ name: "GIF", href: "/gif" }, { name: "GIF Compressor" }]}
      howItWorks="Since browser Canvas can't natively encode animated GIFs, this tool captures the first frame and converts it to a highly optimized WebP format. For static GIFs, this typically provides 60-80% size reduction."
      faq={[
        { question: "Does this work with animated GIFs?", answer: "Currently it optimizes the first frame. Animated GIF optimization requires specialized encoding." },
        { question: "What format is the output?", answer: "WebP — which provides much better compression than GIF while maintaining quality." },
      ]}
      relatedTools={[
        { name: "GIF Resizer", href: "/gif/gif-resizer", description: "Resize GIFs" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress other formats" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} accept="image/gif,image/*" />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">{((originalFile?.size || 0) / 1024).toFixed(1)} KB</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); setSizes(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Quality: {quality}%</label>
            <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Smaller file</span><span>Better quality</span></div>
          </div>
          <button onClick={compress} className="tool-btn">Compress</button>
          {outputUrl && sizes && (
            <div className="tool-result space-y-3">
              <div className="flex items-center justify-center gap-4">
                <div className="text-center"><p className="text-xs text-[var(--color-text-light)]">Before</p><p className="font-semibold">{(sizes.before / 1024).toFixed(1)} KB</p></div>
                <span className="text-2xl">→</span>
                <div className="text-center"><p className="text-xs text-[var(--color-text-light)]">After</p><p className="font-semibold text-[var(--color-success)]">{(sizes.after / 1024).toFixed(1)} KB</p></div>
                <div className="text-center"><p className="text-xs text-[var(--color-text-light)]">Saved</p><p className="font-semibold text-[var(--color-success)]">{Math.round((1 - sizes.after / sizes.before) * 100)}%</p></div>
              </div>
              <a href={outputUrl} download={`compressed-${originalFile?.name?.replace(/\.gif$/i, "")}.webp`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
