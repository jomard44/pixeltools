"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

const FILTERS = [
  { name: "None", filter: "" },
  { name: "Grayscale", filter: "grayscale(100%)" },
  { name: "Sepia", filter: "sepia(100%)" },
  { name: "Warm", filter: "sepia(40%) saturate(120%)" },
  { name: "Cool", filter: "hue-rotate(180deg) saturate(80%)" },
  { name: "Vintage", filter: "sepia(60%) contrast(110%) brightness(90%)" },
  { name: "Vivid", filter: "saturate(180%) contrast(110%)" },
  { name: "Muted", filter: "saturate(50%) brightness(105%)" },
  { name: "High Contrast", filter: "contrast(150%)" },
  { name: "Bright", filter: "brightness(130%)" },
  { name: "Dark", filter: "brightness(70%)" },
  { name: "Invert", filter: "invert(100%)" },
];

export default function PhotoFiltersTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setSelectedFilter(0);
    setOutputUrl(null);
  }, []);

  const applyFilter = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.filter = FILTERS[selectedFilter].filter || "none";
    ctx.drawImage(originalImage, 0, 0);
    ctx.filter = "none";
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, selectedFilter, outputUrl]);

  return (
    <ToolLayout
      title="Photo Filters"
      description="Apply beautiful filters to your photos instantly. Choose from 12 professional presets — no software needed."
      breadcrumbs={[{ name: "Effects", href: "/effects" }, { name: "Photo Filters" }]}
      howItWorks="Choose from a curated set of photo filters to give your image a unique look. Each filter adjusts color properties like saturation, brightness, contrast, and hue. Processing is done in your browser using the Canvas API."
      faq={[
        { question: "Will the filter reduce quality?", answer: "No, filters are applied at full resolution to the original image." },
        { question: "Can I combine filters?", answer: "Currently you can apply one filter at a time. Download the filtered image and re-upload to stack effects." },
      ]}
      relatedTools={[
        { name: "Black & White", href: "/effects/black-and-white", description: "Classic B&W conversion" },
        { name: "Brightness & Contrast", href: "/effects/brightness-contrast", description: "Fine-tune lighting" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress after editing" },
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
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕</button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {FILTERS.map((f, i) => (
              <button key={f.name} onClick={() => setSelectedFilter(i)} className={`relative rounded-lg overflow-hidden border-2 transition ${i === selectedFilter ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30" : "border-gray-200"}`}>
                <img src={originalImage.src} alt={f.name} className="w-full h-16 object-cover" style={{ filter: f.filter || "none" }} />
                <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] text-center py-0.5">{f.name}</span>
              </button>
            ))}
          </div>
          <button onClick={applyFilter} className="tool-btn">Apply &quot;{FILTERS[selectedFilter].name}&quot; Filter</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Filtered" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`filtered-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
