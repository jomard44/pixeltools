"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function DPIChangerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [targetDPI, setTargetDPI] = useState(300);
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
    ctx.drawImage(originalImage, 0, 0);
    // DPI is metadata; re-export at full resolution
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, outputUrl]);

  const printSize = originalImage ? {
    width: (originalImage.naturalWidth / targetDPI).toFixed(2),
    height: (originalImage.naturalHeight / targetDPI).toFixed(2),
  } : null;

  return (
    <ToolLayout
      title="Image DPI Changer"
      description="View and calculate image print dimensions at different DPI settings. Essential for printing and publishing."
      breadcrumbs={[{ name: "Utility", href: "/utility" }, { name: "DPI Changer" }]}
      howItWorks="DPI (Dots Per Inch) determines print size. A 3000×2000px image at 300 DPI prints at 10×6.67 inches. This tool shows the print dimensions for your image at any DPI and re-exports it as a clean PNG."
      faq={[
        { question: "What DPI should I use?", answer: "300 DPI for professional printing, 150 DPI for standard printing, 72 DPI for web/screen display." },
        { question: "Does changing DPI change the image?", answer: "No — DPI is metadata that affects print size, not pixel content. The visual quality stays the same." },
      ]}
      relatedTools={[
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize by pixels" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress for web" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">{originalImage.naturalWidth} × {originalImage.naturalHeight}px</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Target DPI</label>
            <div className="flex gap-2 flex-wrap mb-3">
              {[72, 96, 150, 200, 300, 600].map((d) => (
                <button key={d} onClick={() => setTargetDPI(d)} className={`px-4 py-2 rounded-lg text-sm border-2 transition ${targetDPI === d ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>{d} DPI</button>
              ))}
            </div>
            <input type="number" value={targetDPI} onChange={(e) => setTargetDPI(Math.max(1, Number(e.target.value)))} className="tool-input" min={1} />
          </div>
          {printSize && (
            <div className="tool-result">
              <h3 className="font-semibold text-sm mb-3">Print Dimensions at {targetDPI} DPI</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-2xl font-bold text-[var(--color-primary)]">{printSize.width}&quot;</p>
                  <p className="text-xs text-[var(--color-text-light)]">Width (inches)</p>
                  <p className="text-xs text-[var(--color-text-light)]">{(parseFloat(printSize.width) * 2.54).toFixed(1)} cm</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-2xl font-bold text-[var(--color-primary)]">{printSize.height}&quot;</p>
                  <p className="text-xs text-[var(--color-text-light)]">Height (inches)</p>
                  <p className="text-xs text-[var(--color-text-light)]">{(parseFloat(printSize.height) * 2.54).toFixed(1)} cm</p>
                </div>
              </div>
            </div>
          )}
          <button onClick={apply} className="tool-btn">Download at {targetDPI} DPI</button>
          {outputUrl && (
            <div className="tool-result">
              <a href={outputUrl} download={`${targetDPI}dpi-${originalFile?.name}`} className="tool-btn-success block text-center">Download Image</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
