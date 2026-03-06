"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageFlipperTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [direction, setDirection] = useState<"horizontal" | "vertical">("horizontal");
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
    if (direction === "horizontal") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    } else {
      ctx.translate(0, canvas.height);
      ctx.scale(1, -1);
    }
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, direction, outputUrl]);

  return (
    <ToolLayout
      title="Image Flipper"
      description="Mirror your images horizontally or vertically with a single click."
      breadcrumbs={[{ name: "Edit", href: "/edit" }, { name: "Image Flipper" }]}
      howItWorks="Flips the image by applying a 2D transformation that mirrors pixels either horizontally (left-right) or vertically (top-bottom). No quality is lost in the process."
      faq={[
        { question: "Does flipping reduce quality?", answer: "No. Flipping is a lossless operation that simply reorders pixels." },
      ]}
      relatedTools={[
        { name: "Image Rotator", href: "/edit/image-rotator", description: "Rotate images" },
        { name: "Image Cropper", href: "/resize/image-cropper", description: "Crop images" },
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
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setDirection("horizontal")} className={`flex-1 py-3 rounded-lg text-sm font-medium border-2 transition ${direction === "horizontal" ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>↔ Horizontal (Mirror)</button>
            <button onClick={() => setDirection("vertical")} className={`flex-1 py-3 rounded-lg text-sm font-medium border-2 transition ${direction === "vertical" ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>↕ Vertical (Upside Down)</button>
          </div>
          <button onClick={apply} className="tool-btn">Flip {direction === "horizontal" ? "Horizontally" : "Vertically"}</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Flipped" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`flipped-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
