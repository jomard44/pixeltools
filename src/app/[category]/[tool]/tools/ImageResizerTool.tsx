"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageResizerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockAspect, setLockAspect] = useState(true);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setWidth(img.naturalWidth);
    setHeight(img.naturalHeight);
    setAspectRatio(img.naturalWidth / img.naturalHeight);
    setOutputUrl(null);
  }, []);

  const updateWidth = (w: number) => {
    setWidth(w);
    if (lockAspect) setHeight(Math.round(w / aspectRatio));
  };

  const updateHeight = (h: number) => {
    setHeight(h);
    if (lockAspect) setWidth(Math.round(h * aspectRatio));
  };

  const resize = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0, width, height);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
        setOutputSize(blob.size);
      }
    }, "image/png");
  }, [originalImage, width, height, outputUrl]);

  const presets = [
    { label: "HD (1280×720)", w: 1280, h: 720 },
    { label: "Full HD (1920×1080)", w: 1920, h: 1080 },
    { label: "Square (1080×1080)", w: 1080, h: 1080 },
    { label: "Thumbnail (300×300)", w: 300, h: 300 },
    { label: "2K (2560×1440)", w: 2560, h: 1440 },
  ];

  return (
    <ToolLayout
      title="Image Resizer"
      description="Resize images by pixels or presets. Maintain aspect ratio or set custom dimensions."
      breadcrumbs={[{ name: "Resize", href: "/resize" }, { name: "Image Resizer" }]}
      howItWorks={`Images are resized using the HTML5 Canvas API with bicubic-like interpolation built into your browser. Lock aspect ratio to prevent distortion, or unlock for custom dimensions. All processing is done locally.`}
      faq={[
        { question: "Will resizing reduce image quality?", answer: "Enlarging images beyond their original size can reduce quality. Shrinking images generally maintains quality. For best results, resize down rather than up." },
        { question: "What output format is used?", answer: "Resized images are output as PNG to preserve quality. If you need JPEG, use our Image Compressor after resizing." },
        { question: "Can I resize to exact social media dimensions?", answer: "Yes! Use the presets or enter custom dimensions. For platform-specific sizes, try our Social Media Image Resizer." },
      ]}
      relatedTools={[
        { name: "Image Cropper", href: "/resize/image-cropper", description: "Crop images to size" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress after resizing" },
        { name: "Profile Picture Maker", href: "/resize/profile-picture-maker", description: "Circle crop for profiles" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-24 h-24 object-cover rounded-lg" />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">{originalImage.naturalWidth} × {originalImage.naturalHeight} • {originalFile ? (originalFile.size / 1024).toFixed(1) : 0} KB</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOriginalFile(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Remove</button>
          </div>
          {/* Presets */}
          <div>
            <label className="block text-sm font-medium mb-2">Presets</label>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button key={p.label} onClick={() => { setWidth(p.w); setHeight(p.h); setLockAspect(false); }} className="px-3 py-1 text-xs border border-[var(--color-border)] rounded-full hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">{p.label}</button>
              ))}
              <button onClick={() => { if (originalImage) { setWidth(originalImage.naturalWidth); setHeight(originalImage.naturalHeight); setLockAspect(true); } }} className="px-3 py-1 text-xs border border-[var(--color-border)] rounded-full hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">Original</button>
            </div>
          </div>
          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Width (px)</label>
              <input type="number" className="tool-input" value={width} onChange={(e) => updateWidth(Number(e.target.value))} min={1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height (px)</label>
              <input type="number" className="tool-input" value={height} onChange={(e) => updateHeight(Number(e.target.value))} min={1} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={lockAspect} onChange={(e) => setLockAspect(e.target.checked)} className="rounded" />
            Lock aspect ratio
          </label>
          <button onClick={resize} className="tool-btn">Resize Image</button>
          {outputUrl && (
            <div className="tool-result">
              <p className="font-medium mb-2">Resized: {width} × {height}</p>
              <p className="text-sm text-white/80 mb-4">Size: {(outputSize / 1024).toFixed(1)} KB</p>
              <a href={outputUrl} download={`resized-${width}x${height}-${originalFile?.name}`} className="tool-btn-success block text-center">Download Resized Image</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
