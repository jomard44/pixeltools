"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ImageCompressorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(80);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState(0);
  const [processing, setProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
    setOutputSize(0);
  }, []);

  const compress = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    setProcessing(true);
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          if (outputUrl) URL.revokeObjectURL(outputUrl);
          const url = URL.createObjectURL(blob);
          setOutputUrl(url);
          setOutputSize(blob.size);
        }
        setProcessing(false);
      },
      "image/jpeg",
      quality / 100
    );
  }, [originalImage, quality, outputUrl]);

  const savings = originalFile && outputSize > 0
    ? Math.round((1 - outputSize / originalFile.size) * 100)
    : 0;

  return (
    <ToolLayout
      title="Image Compressor"
      description="Reduce image file size while maintaining quality. Adjust the quality slider and download the compressed image."
      breadcrumbs={[
        { name: "Compress", href: "/compress" },
        { name: "Image Compressor" },
      ]}
      howItWorks={`This tool compresses images by re-encoding them as JPEG with an adjustable quality setting. Lower quality = smaller file size but more compression artifacts. A quality of 80% typically provides a good balance between file size and visual quality.

All processing happens in your browser using the HTML5 Canvas API. Your images are never uploaded to any server.`}
      faq={[
        { question: "Does compressing reduce image quality?", answer: "JPEG compression trades some quality for smaller file size. At 80% quality, the difference is barely noticeable. Below 50%, artifacts become visible." },
        { question: "What formats are supported?", answer: "You can upload any image format (PNG, JPG, WebP, GIF, BMP). The output is always JPEG since it provides the best compression ratio for photos." },
        { question: "Is there a file size limit?", answer: "No! Since all processing happens in your browser, there are no server-imposed limits. Very large images may take a moment to process depending on your device." },
        { question: "Are my images uploaded to a server?", answer: "Never. All compression happens locally in your browser using the Canvas API. Your images never leave your device." },
      ]}
      relatedTools={[
        { name: "PNG Compressor", href: "/compress/png-compressor", description: "Compress PNG images specifically" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize images by dimensions" },
        { name: "PNG to JPG", href: "/convert/png-to-jpg", description: "Convert PNG to JPEG format" },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />

      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          {/* Preview */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img
              src={originalImage.src}
              alt="Original"
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div>
              <p className="font-medium text-sm">{originalFile?.name}</p>
              <p className="text-xs text-[var(--color-text-light)]">
                {originalImage.naturalWidth} × {originalImage.naturalHeight} •{" "}
                {originalFile ? (originalFile.size / 1024).toFixed(1) : 0} KB
              </p>
            </div>
            <button
              onClick={() => { setOriginalImage(null); setOriginalFile(null); setOutputUrl(null); }}
              className="ml-auto text-sm text-[var(--color-text-light)] hover:text-red-500"
            >
              ✕ Remove
            </button>
          </div>

          {/* Quality slider */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Quality: {quality}%
            </label>
            <input
              type="range"
              min={10}
              max={100}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1">
              <span>Smaller file</span>
              <span>Higher quality</span>
            </div>
          </div>

          <button onClick={compress} disabled={processing} className="tool-btn">
            {processing ? "Compressing..." : "Compress Image"}
          </button>

          {/* Result */}
          {outputUrl && (
            <div className="tool-result">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">Compressed Result</span>
                <span className="tool-result-value text-lg">
                  {savings > 0 ? `-${savings}%` : `+${Math.abs(savings)}%`}
                </span>
              </div>
              <div className="flex justify-between text-sm text-white/80 mb-4">
                <span>Original: {originalFile ? (originalFile.size / 1024).toFixed(1) : 0} KB</span>
                <span>Compressed: {(outputSize / 1024).toFixed(1)} KB</span>
              </div>
              <a
                href={outputUrl}
                download={`compressed-${originalFile?.name?.replace(/\.\w+$/, "")}.jpg`}
                className="tool-btn-success block text-center"
              >
                Download Compressed Image
              </a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
