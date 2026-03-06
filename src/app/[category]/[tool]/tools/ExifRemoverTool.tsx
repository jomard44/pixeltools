"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ExifRemoverTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [sizes, setSizes] = useState<{ before: number; after: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
    setSizes(null);
  }, []);

  const strip = useCallback(() => {
    if (!originalImage || !canvasRef.current || !originalFile) return;
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
        setSizes({ before: originalFile.size, after: blob.size });
      }
    }, "image/png");
  }, [originalImage, originalFile, outputUrl]);

  return (
    <ToolLayout
      title="EXIF / Metadata Remover"
      description="Strip all metadata (EXIF, GPS, camera info) from your images for privacy. The visual content stays identical."
      breadcrumbs={[{ name: "Utility", href: "/utility" }, { name: "EXIF Remover" }]}
      howItWorks="Re-renders your image through an HTML5 Canvas, which produces a clean output containing only pixel data — all metadata (EXIF, XMP, IPTC, GPS coordinates, camera settings) is stripped."
      faq={[
        { question: "What metadata is removed?", answer: "All of it — EXIF data (camera model, settings), GPS coordinates, timestamps, software info, and any embedded profiles." },
        { question: "Does this change image quality?", answer: "The pixel content remains identical. The output is a clean PNG with no metadata." },
      ]}
      relatedTools={[
        { name: "EXIF Viewer", href: "/utility/exif-viewer", description: "View metadata first" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Then compress" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Preview" className="w-16 h-16 object-cover rounded" />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">{((originalFile?.size || 0) / 1024).toFixed(1)} KB</p>
            </div>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <button onClick={strip} className="tool-btn">Strip All Metadata</button>
          {outputUrl && sizes && (
            <div className="tool-result space-y-4">
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-light)]">Before</p>
                  <p className="font-semibold">{(sizes.before / 1024).toFixed(1)} KB</p>
                </div>
                <span className="text-2xl">→</span>
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-light)]">After (clean)</p>
                  <p className="font-semibold text-[var(--color-success)]">{(sizes.after / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <p className="text-center text-sm text-[var(--color-success)]">✓ All metadata stripped successfully</p>
              <a href={outputUrl} download={`clean-${originalFile?.name?.replace(/\.\w+$/, "")}.png`} className="tool-btn-success block text-center">Download Clean Image</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
