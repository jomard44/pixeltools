"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ProfilePictureMakerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [size, setSize] = useState(400);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const generate = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, size, size);
    // Circle clip
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    // Center-crop the image
    const srcSize = Math.min(originalImage.naturalWidth, originalImage.naturalHeight);
    const sx = (originalImage.naturalWidth - srcSize) / 2;
    const sy = (originalImage.naturalHeight - srcSize) / 2;
    ctx.drawImage(originalImage, sx, sy, srcSize, srcSize, 0, 0, size, size);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, size, outputUrl]);

  return (
    <ToolLayout
      title="Profile Picture Maker"
      description="Create perfect circle-cropped profile pictures for social media. Automatically center-crops and rounds your photo."
      breadcrumbs={[{ name: "Resize", href: "/resize" }, { name: "Profile Picture Maker" }]}
      howItWorks={`This tool center-crops your image into a perfect square, then applies a circular mask. The result is a transparent PNG with a circle-cropped profile picture at your chosen size.`}
      faq={[
        { question: "What size should my profile picture be?", answer: "Most platforms use 400×400 pixels. Instagram recommends 320×320, LinkedIn uses 400×400, and Twitter/X uses 400×400." },
        { question: "Will it have a transparent background?", answer: "Yes! The output is a PNG with a transparent background outside the circle." },
      ]}
      relatedTools={[
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize to exact dimensions" },
        { name: "Image Cropper", href: "/resize/image-cropper", description: "Custom aspect ratio cropping" },
        { name: "Round Corners", href: "/edit/round-corners", description: "Add rounded corners instead" },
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
            <label className="block text-sm font-medium mb-1">Size (px): {size}×{size}</label>
            <input type="range" min={64} max={1024} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full" />
            <div className="flex flex-wrap gap-2 mt-2">
              {[200, 300, 400, 500, 800].map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`px-3 py-1 text-xs border rounded-full transition-colors ${size === s ? "border-[var(--color-primary)] text-[var(--color-primary)] bg-indigo-50" : "border-[var(--color-border)] hover:border-[var(--color-primary)]"}`}>{s}×{s}</button>
              ))}
            </div>
          </div>
          <button onClick={generate} className="tool-btn">Create Profile Picture</button>
          {outputUrl && (
            <div className="tool-result text-center">
              <img src={outputUrl} alt="Profile" className="w-32 h-32 rounded-full mx-auto mb-4" />
              <p className="text-sm text-white/80 mb-4">{size}×{size} PNG with transparent background</p>
              <a href={outputUrl} download={`profile-${size}x${size}.png`} className="tool-btn-success inline-block px-8">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
