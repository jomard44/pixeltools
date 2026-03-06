"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

interface FormatConverterProps {
  title: string;
  description: string;
  breadcrumbs: { name: string; href?: string }[];
  outputMime: string;
  outputExt: string;
  quality?: number;
  howItWorks: string;
  faq: { question: string; answer: string }[];
  relatedTools: { name: string; href: string; description: string }[];
}

export default function FormatConverter({
  title,
  description,
  breadcrumbs,
  outputMime,
  outputExt,
  quality = 0.92,
  howItWorks,
  faq,
  relatedTools,
}: FormatConverterProps) {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState(0);
  const [processing, setProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const convert = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    setProcessing(true);
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // White fill for JPEG (no transparency)
    if (outputMime === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (outputUrl) URL.revokeObjectURL(outputUrl);
          setOutputUrl(URL.createObjectURL(blob));
          setOutputSize(blob.size);
        }
        setProcessing(false);
      },
      outputMime,
      quality
    );
  }, [originalImage, outputMime, quality, outputUrl]);

  return (
    <ToolLayout
      title={title}
      description={description}
      breadcrumbs={breadcrumbs}
      howItWorks={howItWorks}
      faq={faq}
      relatedTools={relatedTools}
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
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Remove</button>
          </div>
          <button onClick={convert} disabled={processing} className="tool-btn">{processing ? "Converting..." : `Convert to ${outputExt.toUpperCase()}`}</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">Converted to {outputExt.toUpperCase()}</span>
                <span className="text-sm text-white/80">{(outputSize / 1024).toFixed(1)} KB</span>
              </div>
              <a href={outputUrl} download={`${originalFile?.name?.replace(/\.\w+$/, "")}.${outputExt}`} className="tool-btn-success block text-center">Download .{outputExt} File</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
