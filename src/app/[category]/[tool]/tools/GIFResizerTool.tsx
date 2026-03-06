"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function GIFResizerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setWidth(img.naturalWidth);
    setHeight(img.naturalHeight);
    setAspectRatio(img.naturalWidth / img.naturalHeight);
    setOutputUrl(null);
  }, []);

  const handleWidthChange = (w: number) => {
    setWidth(w);
    if (lockRatio) setHeight(Math.round(w / aspectRatio));
  };
  const handleHeightChange = (h: number) => {
    setHeight(h);
    if (lockRatio) setWidth(Math.round(h * aspectRatio));
  };

  const apply = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(originalImage, 0, 0, width, height);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, width, height, outputUrl]);

  return (
    <ToolLayout
      title="GIF Resizer"
      description="Resize GIF images to any dimensions. Perfect for fitting GIFs into specific layouts or reducing file size."
      breadcrumbs={[{ name: "GIF", href: "/gif" }, { name: "GIF Resizer" }]}
      howItWorks="Resizes the GIF (first frame) to your specified dimensions using high-quality image smoothing. Output is a PNG at the new size."
      faq={[
        { question: "Does this resize animated GIFs?", answer: "Currently it resizes the first frame of the GIF. Full animated GIF resizing requires specialized frame-by-frame processing." },
      ]}
      relatedTools={[
        { name: "GIF Compressor", href: "/gif/gif-compressor", description: "Compress GIFs" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize other formats" },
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
              <p className="text-xs text-[var(--color-text-light)]">{originalImage.naturalWidth} × {originalImage.naturalHeight}</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Width (px)</label>
              <input type="number" value={width} onChange={(e) => handleWidthChange(Number(e.target.value))} className="tool-input" min={1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height (px)</label>
              <input type="number" value={height} onChange={(e) => handleHeightChange(Number(e.target.value))} className="tool-input" min={1} />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={lockRatio} onChange={(e) => setLockRatio(e.target.checked)} className="rounded" />
            <span className="text-sm font-medium">Lock aspect ratio</span>
          </label>
          <button onClick={apply} className="tool-btn">Resize GIF</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Resized" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`resized-${originalFile?.name?.replace(/\.gif$/i, "")}.png`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
