"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageRotatorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [angle, setAngle] = useState(90);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setAngle(90);
    setOutputUrl(null);
  }, []);

  const apply = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const w = originalImage.naturalWidth;
    const h = originalImage.naturalHeight;
    const rad = (angle * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    canvas.width = Math.round(w * cos + h * sin);
    canvas.height = Math.round(w * sin + h * cos);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rad);
    ctx.drawImage(originalImage, -w / 2, -h / 2);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, angle, outputUrl]);

  return (
    <ToolLayout
      title="Image Rotator"
      description="Rotate images by any angle. Quick presets for 90°, 180°, 270° rotations, or enter a custom angle."
      breadcrumbs={[{ name: "Edit", href: "/edit" }, { name: "Image Rotator" }]}
      howItWorks="Rotates the image by the specified angle using the Canvas 2D transformation API. The canvas automatically resizes to fit the rotated image without cropping."
      faq={[
        { question: "Does rotation reduce quality?", answer: "The rotation preserves all original pixel data. For non-90° angles, some interpolation is needed which may cause minimal softening." },
      ]}
      relatedTools={[
        { name: "Image Flipper", href: "/edit/image-flipper", description: "Mirror images" },
        { name: "Image Cropper", href: "/resize/image-cropper", description: "Crop after rotating" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <img src={originalImage.src} alt="Original" className="w-16 h-16 object-cover rounded" style={{ transform: `rotate(${angle}deg)` }} />
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setOutputUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕</button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[90, 180, 270, 45, 135].map((a) => (
              <button key={a} onClick={() => setAngle(a)} className={`px-4 py-2 rounded-lg text-sm border transition ${angle === a ? "bg-[var(--color-primary)] text-white border-transparent" : "border-gray-300 hover:border-[var(--color-primary)]"}`}>{a}°</button>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Custom Angle: {angle}°</label>
            <input type="range" min={1} max={359} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full" />
          </div>
          <button onClick={apply} className="tool-btn">Rotate {angle}°</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Rotated" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`rotated-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
