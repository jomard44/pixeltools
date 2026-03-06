"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function AddTextTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [text, setText] = useState("Your Text Here");
  const [fontSize, setFontSize] = useState(48);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [textColor, setTextColor] = useState("#ffffff");
  const [posX, setPosX] = useState(50);
  const [posY, setPosY] = useState(50);
  const [shadow, setShadow] = useState(true);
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
    ctx.drawImage(originalImage, 0, 0);
    const x = (posX / 100) * canvas.width;
    const y = (posY / 100) * canvas.height;
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (shadow) {
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
    }
    ctx.fillStyle = textColor;
    ctx.fillText(text, x, y);
    ctx.shadowColor = "transparent";
    canvas.toBlob((blob) => {
      if (blob) {
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        setOutputUrl(URL.createObjectURL(blob));
      }
    }, "image/png");
  }, [originalImage, text, fontSize, fontFamily, textColor, posX, posY, shadow, outputUrl]);

  return (
    <ToolLayout
      title="Add Text to Image"
      description="Add custom text overlays to your images. Choose font, size, color, and position."
      breadcrumbs={[{ name: "Text", href: "/text" }, { name: "Add Text" }]}
      howItWorks="Places text on your image using the Canvas 2D text rendering API. You can control the font, size, color, position, and whether to add a drop shadow for readability."
      faq={[
        { question: "What fonts are available?", answer: "System fonts that are universally available: Arial, Verdana, Georgia, Times New Roman, Courier New, and Impact." },
      ]}
      relatedTools={[
        { name: "Watermark Maker", href: "/text/watermark-maker", description: "Add watermarks" },
        { name: "Meme Generator", href: "/text/meme-generator", description: "Create memes" },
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
            <label className="block text-sm font-medium mb-1">Text</label>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="tool-input" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Font</label>
              <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="tool-input">
                {["Arial", "Verdana", "Georgia", "Times New Roman", "Courier New", "Impact"].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Size: {fontSize}px</label>
              <input type="range" min={12} max={200} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-10 rounded cursor-pointer" />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} className="rounded" />
                <span className="text-sm font-medium">Drop Shadow</span>
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">X Position: {posX}%</label>
              <input type="range" min={0} max={100} value={posX} onChange={(e) => setPosX(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Y Position: {posY}%</label>
              <input type="range" min={0} max={100} value={posY} onChange={(e) => setPosY(Number(e.target.value))} className="w-full" />
            </div>
          </div>
          <button onClick={apply} className="tool-btn">Add Text to Image</button>
          {outputUrl && (
            <div className="tool-result">
              <img src={outputUrl} alt="With Text" className="max-w-full max-h-48 rounded-lg mx-auto mb-4" />
              <a href={outputUrl} download={`text-${originalFile?.name}`} className="tool-btn-success block text-center">Download</a>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
