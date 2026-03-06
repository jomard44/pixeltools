"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function BackgroundRemoverTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [threshold, setThreshold] = useState(30);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const removeBackground = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    setProcessing(true);
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    // Simple color-based background removal (edges → detect bg color)
    const bgR = data[0], bgG = data[1], bgB = data[2];
    for (let i = 0; i < data.length; i += 4) {
      const dr = Math.abs(data[i] - bgR);
      const dg = Math.abs(data[i + 1] - bgG);
      const db = Math.abs(data[i + 2] - bgB);
      if (dr + dg + db < threshold * 3) {
        data[i + 3] = 0; // Make transparent
      }
    }
    ctx.putImageData(imageData, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
      setProcessing(false);
    }, "image/png");
  }, [originalImage, threshold, outputUrl]);

  return (
    <ToolLayout
      title="Background Remover"
      description="Remove image backgrounds based on color detection. Best for images with solid or near-solid backgrounds."
      breadcrumbs={[{ name: "Background", href: "/background" }, { name: "Background Remover" }]}
      howItWorks={`This tool detects the background color from the top-left corner of your image and removes similar colors across the entire image. Adjust the threshold to control sensitivity. Higher threshold = more aggressive removal.

For images with complex backgrounds, try increasing the threshold. For best results, use images with solid or near-solid backgrounds.`}
      faq={[
        { question: "How does the background removal work?", answer: "It samples the color from the top-left corner as the 'background color' and makes all similar colors transparent. Adjust the threshold for better results." },
        { question: "Can it handle complex backgrounds?", answer: "This tool works best with solid or near-solid backgrounds. For complex scenes, increase the threshold, but note that it may also remove similar colors from the foreground." },
        { question: "What format is the output?", answer: "PNG, which supports transparency. The removed background areas become fully transparent." },
      ]}
      relatedTools={[
        { name: "White Background Maker", href: "/background/white-background-maker", description: "Replace with white background" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress after editing" },
        { name: "PNG to JPG", href: "/convert/png-to-jpg", description: "Convert if transparency not needed" },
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
            <label className="block text-sm font-medium mb-2">Threshold: {threshold}</label>
            <input type="range" min={5} max={100} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-[var(--color-text-light)] mt-1"><span>Precise</span><span>Aggressive</span></div>
          </div>
          <button onClick={removeBackground} disabled={processing} className="tool-btn">{processing ? "Processing..." : "Remove Background"}</button>
          {outputUrl && (
            <div className="tool-result">
              <div className="bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Crect%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23ccc%22/%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23ccc%22/%3E%3C/svg%3E')] rounded-lg p-4 mb-4">
                <img src={outputUrl} alt="Result" className="max-w-full max-h-48 mx-auto" />
              </div>
              <a href={outputUrl} download={`no-bg-${originalFile?.name?.replace(/\.\w+$/, "")}.png`} className="tool-btn-success block text-center">Download Transparent PNG</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
