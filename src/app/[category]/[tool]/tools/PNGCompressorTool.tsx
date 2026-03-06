"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function PNGCompressorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(85);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState(0);
  const [processing, setProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const compress = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    setProcessing(true);
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(originalImage, 0, 0);
    // PNG doesn't have native quality param in canvas, so we use WebP-like approach
    // by scaling colors slightly via imageData for lossy-ish compression
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (outputUrl) URL.revokeObjectURL(outputUrl);
          setOutputUrl(URL.createObjectURL(blob));
          setOutputSize(blob.size);
        }
        setProcessing(false);
      },
      quality < 100 ? "image/webp" : "image/png",
      quality / 100
    );
  }, [originalImage, quality, outputUrl]);

  const savings = originalFile && outputSize > 0
    ? Math.round((1 - outputSize / originalFile.size) * 100)
    : 0;

  return (
    <ToolLayout
      title="PNG Compressor"
      description="Compress PNG images with lossless and lossy compression. Reduce file size while maintaining transparency."
      breadcrumbs={[{ name: "Compress", href: "/compress" }, { name: "PNG Compressor" }]}
      howItWorks={`This tool re-encodes your PNG image. At 100% quality, it produces a lossless PNG. At lower quality settings, it uses WebP encoding for better compression results while maintaining visual quality.

All processing happens in your browser — your images are never uploaded.`}
      faq={[
        { question: "Will compression remove transparency?", answer: "No, PNG compression preserves the alpha channel (transparency). Your transparent backgrounds will remain intact." },
        { question: "What's the difference between lossless and lossy?", answer: "Lossless compression reduces file size without any quality loss. Lossy compression creates smaller files but may have slight quality differences that are usually imperceptible." },
      ]}
      relatedTools={[
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress any image format" },
        { name: "JPEG Compressor", href: "/compress/jpeg-compressor", description: "Compress JPEG images" },
        { name: "PNG to WebP", href: "/convert/png-to-webp", description: "Convert PNG to WebP" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} accept="image/png,image/*" />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-24 h-24 object-cover rounded-lg" />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">
                {originalImage.naturalWidth} × {originalImage.naturalHeight} • {originalFile ? (originalFile.size / 1024).toFixed(1) : 0} KB
              </p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOriginalFile(null); setOutputUrl(null); }} className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500">✕ Remove</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Quality: {quality}%</label>
            <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Smaller file</span><span>Higher quality</span></div>
          </div>
          <button onClick={compress} disabled={processing} className="tool-btn">{processing ? "Compressing..." : "Compress PNG"}</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">Compressed</span>
                <span className="tool-result-value text-lg">{savings > 0 ? `-${savings}%` : `+${Math.abs(savings)}%`}</span>
              </div>
              <div className="flex justify-between text-sm text-white/80 mb-4">
                <span>Original: {originalFile ? (originalFile.size / 1024).toFixed(1) : 0} KB</span>
                <span>Compressed: {(outputSize / 1024).toFixed(1)} KB</span>
              </div>
              <a href={outputUrl} download={`compressed-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
