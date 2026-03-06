"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function WatermarkMakerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [text, setText] = useState("© Your Name");
  const [opacity, setOpacity] = useState(30);
  const [fontSize, setFontSize] = useState(24);
  const [repeat, setRepeat] = useState(false);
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
    const w = originalImage.naturalWidth;
    const h = originalImage.naturalHeight;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0);
    ctx.font = `${fontSize}px Arial`;
    ctx.fillStyle = `rgba(255,255,255,${opacity / 100})`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (repeat) {
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-Math.PI / 6);
      const spacing = fontSize * 5;
      for (let y = -h; y < h * 2; y += spacing) {
        for (let x = -w; x < w * 2; x += spacing) {
          ctx.fillText(text, x - w / 2, y - h / 2);
        }
      }
      ctx.restore();
    } else {
      ctx.fillText(text, w / 2, h - fontSize * 1.5);
    }
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, text, opacity, fontSize, repeat, outputUrl]);

  return (
    <ToolLayout
      title="Watermark Maker"
      description="Add text watermarks to protect your images. Choose between a single watermark or repeating pattern."
      breadcrumbs={[{ name: "Text", href: "/text" }, { name: "Watermark Maker" }]}
      howItWorks="Overlays semi-transparent text onto your image. Choose a single centered watermark at the bottom or a repeating diagonal pattern that covers the entire image for maximum protection."
      faq={[
        { question: "Can I use this for copyright protection?", answer: "Yes! Adding watermarks helps identify your images and discourages unauthorized use." },
        { question: "Will the watermark affect quality?", answer: "No — the original image quality is preserved. Only the watermark text is added on top." },
      ]}
      relatedTools={[
        { name: "Add Text", href: "/text/add-text-to-image", description: "Add visible text" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress after watermarking" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Watermark Text</label>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="tool-input" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Opacity: {opacity}%</label>
              <input type="range" min={5} max={80} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Font Size: {fontSize}px</label>
              <input type="range" min={12} max={100} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={repeat} onChange={(e) => setRepeat(e.target.checked)} className="rounded" />
            <span className="text-sm font-medium">Repeat pattern across image</span>
          </label>
          <button onClick={apply} className="tool-btn">Add Watermark</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Watermarked" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`watermarked-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
