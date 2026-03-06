"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function MemeGeneratorTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setOutputUrl(null);
  }, []);

  const drawMemeText = (ctx: CanvasRenderingContext2D, text: string, y: number, maxWidth: number) => {
    const fontSize = Math.max(24, Math.floor(maxWidth / 14));
    ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = fontSize / 12;
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = "#FFFFFF";
    const upperText = text.toUpperCase();
    ctx.strokeText(upperText, maxWidth / 2, y, maxWidth * 0.9);
    ctx.fillText(upperText, maxWidth / 2, y, maxWidth * 0.9);
  };

  const apply = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = originalImage.naturalWidth;
    canvas.height = originalImage.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(originalImage, 0, 0);
    const fontSize = Math.max(24, Math.floor(canvas.width / 14));
    if (topText) drawMemeText(ctx, topText, fontSize * 1.2, canvas.width);
    if (bottomText) drawMemeText(ctx, bottomText, canvas.height - fontSize * 1.2, canvas.width);
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, topText, bottomText, outputUrl]);

  return (
    <ToolLayout
      title="Meme Generator"
      description="Create memes with classic Impact font top and bottom text. Upload any image and add your caption."
      breadcrumbs={[{ name: "Text", href: "/text" }, { name: "Meme Generator" }]}
      howItWorks="Adds classic meme-style text (white Impact font with black outline) to the top and bottom of your image. The text automatically scales based on image width."
      faq={[
        { question: "Can I customize the font?", answer: "The meme generator uses the classic Impact font for authentic meme style. For custom fonts, use the Add Text tool." },
        { question: "Is the text automatically uppercase?", answer: "Yes, in classic meme tradition, all text is automatically converted to uppercase." },
      ]}
      relatedTools={[
        { name: "Add Text", href: "/text/add-text-to-image", description: "Custom text overlay" },
        { name: "Photo Filters", href: "/effects/photo-filters", description: "Add effects" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress for sharing" },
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
            <label className="block text-sm font-medium mb-1">Top Text</label>
            <input type="text" value={topText} onChange={(e) => setTopText(e.target.value)} className="tool-input" placeholder="TOP TEXT" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Bottom Text</label>
            <input type="text" value={bottomText} onChange={(e) => setBottomText(e.target.value)} className="tool-input" placeholder="BOTTOM TEXT" />
          </div>
          <button onClick={apply} className="tool-btn" disabled={!topText && !bottomText}>Generate Meme</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="Meme" className="max-w-full max-h-56 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`meme-${originalFile?.name}`} className="tool-btn-success block text-center">Download Meme</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
