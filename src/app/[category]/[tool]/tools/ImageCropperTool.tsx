"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageCropperTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(0);
  const [cropH, setCropH] = useState(0);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setCropX(0);
    setCropY(0);
    setCropW(img.naturalWidth);
    setCropH(img.naturalHeight);
    setOutputUrl(null);
  }, []);

  const applyPreset = (ratio: number) => {
    if (!originalImage) return;
    const w = originalImage.naturalWidth;
    const h = originalImage.naturalHeight;
    let cw: number, ch: number;
    if (w / h > ratio) {
      ch = h;
      cw = Math.round(h * ratio);
    } else {
      cw = w;
      ch = Math.round(w / ratio);
    }
    setCropX(Math.round((w - cw) / 2));
    setCropY(Math.round((h - ch) / 2));
    setCropW(cw);
    setCropH(ch);
  };

  const crop = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = cropW;
    canvas.height = cropH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, cropX, cropY, cropW, cropH, outputUrl]);

  const presets = [
    { label: "1:1 Square", r: 1 },
    { label: "16:9", r: 16 / 9 },
    { label: "4:3", r: 4 / 3 },
    { label: "3:2", r: 3 / 2 },
    { label: "9:16", r: 9 / 16 },
  ];

  return (
    <ToolLayout
      title="Image Cropper"
      description="Crop images with custom dimensions or preset aspect ratios. Free-form and ratio-locked cropping."
      breadcrumbs={[{ name: "Resize", href: "/resize" }, { name: "Image Cropper" }]}
      howItWorks={`Enter the crop coordinates (X, Y position) and dimensions (width, height) to define the crop area. Use aspect ratio presets for common sizes. The image is cropped using the Canvas API in your browser.`}
      faq={[
        { question: "Can I crop to a specific aspect ratio?", answer: "Yes! Use the preset aspect ratios (1:1, 16:9, 4:3, etc.) or enter custom dimensions." },
        { question: "Does cropping reduce quality?", answer: "No, cropping simply extracts a portion of the original image at full quality." },
      ]}
      relatedTools={[
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize after cropping" },
        { name: "Profile Picture Maker", href: "/resize/profile-picture-maker", description: "Circle crop for profiles" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress after cropping" },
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
              <p className="text-xs text-[var(--color-text-light)]">{originalImage.naturalWidth} × {originalImage.naturalHeight}</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Remove</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Aspect Ratio Presets</label>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button key={p.label} onClick={() => applyPreset(p.r)} className="px-3 py-1 text-xs border border-[var(--color-border)] rounded-full hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">{p.label}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div><label className="block text-sm font-medium mb-1">X</label><input type="number" className="tool-input" value={cropX} onChange={(e) => setCropX(Number(e.target.value))} min={0} /></div>
            <div><label className="block text-sm font-medium mb-1">Y</label><input type="number" className="tool-input" value={cropY} onChange={(e) => setCropY(Number(e.target.value))} min={0} /></div>
            <div><label className="block text-sm font-medium mb-1">Width</label><input type="number" className="tool-input" value={cropW} onChange={(e) => setCropW(Number(e.target.value))} min={1} /></div>
            <div><label className="block text-sm font-medium mb-1">Height</label><input type="number" className="tool-input" value={cropH} onChange={(e) => setCropH(Number(e.target.value))} min={1} /></div>
          </div>
          <button onClick={crop} className="tool-btn">Crop Image</button>
          {outputUrl && (
            <div className="tool-result">
              <p className="font-medium mb-2">Cropped: {cropW} × {cropH}</p>
              <img src={outputUrl} alt="Cropped" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`cropped-${originalFile?.name}`} className="tool-btn-success block text-center">Download Cropped Image</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
