"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function BrightnessContrastTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setOutputUrl(null);
  }, []);

  const apply = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
    ctx.drawImage(originalImage, 0, 0);
    ctx.filter = "none";
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, brightness, contrast, saturation, outputUrl]);

  return (
    <ToolLayout
      title="Brightness & Contrast Adjuster"
      description="Fine-tune your photo's brightness, contrast, and saturation with intuitive sliders."
      breadcrumbs={[{ name: "Effects", href: "/effects" }, { name: "Brightness & Contrast" }]}
      howItWorks="Adjust three main photo properties — brightness, contrast, and saturation — using simple sliders. Changes are applied using the Canvas API at full resolution."
      faq={[
        { question: "What do the values mean?", answer: "100% is the original. Below 100% reduces the effect, above 100% increases it. 0% brightness = black, 200% = doubled brightness." },
      ]}
      relatedTools={[
        { name: "Photo Filters", href: "/effects/photo-filters", description: "Quick filter presets" },
        { name: "Sharpen Image", href: "/effects/sharpen-image", description: "Sharpen your photo" },
        { name: "Black & White", href: "/effects/black-and-white", description: "Monochrome conversion" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" style={{ filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)` }} />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          {[
            { label: "Brightness", value: brightness, setter: setBrightness },
            { label: "Contrast", value: contrast, setter: setContrast },
            { label: "Saturation", value: saturation, setter: setSaturation },
          ].map(({ label, value, setter }) => (
            <div key={label}>
              <label className="block text-sm font-medium mb-2">{label}: {value}%</label>
              <input type="range" min={0} max={200} value={value} onChange={(e) => setter(Number(e.target.value))} className="w-full" />
              <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>0%</span><span>100%</span><span>200%</span></div>
            </div>
          ))}
          <div className="flex gap-3">
            <button onClick={apply} className="tool-btn flex-1">Apply Adjustments</button>
            <button onClick={() => { setBrightness(100); setContrast(100); setSaturation(100); }} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Reset</button>
          </div>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Adjusted" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`adjusted-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
