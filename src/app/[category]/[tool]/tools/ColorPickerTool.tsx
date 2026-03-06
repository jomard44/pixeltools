"use client";

import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

export default function ColorPickerTool() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [pickedColor, setPickedColor] = useState<string | null>(null);
  const [pickedRgb, setPickedRgb] = useState<number[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState("");

  const handleImageLoad = useCallback((img: HTMLImageElement, file: File) => {
    setOriginalImage(img);
    setOriginalFile(file);
    setColors([]);
    setPickedColor(null);
    // Draw onto canvas
    setTimeout(() => {
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.drawImage(img, 0, 0);
      }
    }, 50);
  }, []);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = `#${[pixel[0], pixel[1], pixel[2]].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
    setPickedColor(hex);
    setPickedRgb([pixel[0], pixel[1], pixel[2]]);
    if (!colors.includes(hex)) setColors((prev) => [...prev.slice(-7), hex]);
  }, [colors]);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <ToolLayout
      title="Color Picker from Image"
      description="Pick any color from an image. Get HEX, RGB, and HSL values instantly by clicking anywhere on the image."
      breadcrumbs={[{ name: "Colors", href: "/colors" }, { name: "Color Picker" }]}
      howItWorks="Upload an image, then click anywhere on it to pick a color. The tool reads the pixel color at that exact position and provides HEX, RGB, and HSL values ready to copy."
      faq={[
        { question: "How accurate is the color?", answer: "100% accurate — the tool reads the exact pixel value at the point you click." },
        { question: "Can I build a palette?", answer: "Yes! Every color you click is added to the swatch history at the bottom." },
      ]}
      relatedTools={[
        { name: "Color Palette Generator", href: "/colors/color-palette-generator", description: "Auto-extract palettes" },
        { name: "Invert Colors", href: "/colors/invert-colors", description: "Invert image colors" },
      ]}
    >
      {!originalImage ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <p className="font-medium text-sm">{originalFile?.name}</p>
            <button onClick={() => { setOriginalImage(null); setPickedColor(null); setColors([]); }} className="ml-auto text-sm hover:text-red-500">✕ Clear</button>
          </div>
          <p className="text-sm text-[var(--color-text-light)]">Click anywhere on the image to pick a color</p>
          <canvas ref={canvasRef} onClick={handleCanvasClick} className="max-w-full max-h-80 rounded-lg cursor-crosshair border border-gray-200 mx-auto" style={{ display: "block" }} />
          {pickedColor && (
            <div className="tool-result">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg border-2 border-gray-200 flex-shrink-0" style={{ backgroundColor: pickedColor }} />
                <div className="space-y-1 flex-1">
                  {[
                    { label: "HEX", value: pickedColor.toUpperCase() },
                    { label: "RGB", value: `rgb(${pickedRgb.join(", ")})` },
                    { label: "HSL", value: (() => {
                      const [r, g, b] = pickedRgb.map((c) => c / 255);
                      const max = Math.max(r, g, b), min = Math.min(r, g, b);
                      const l = (max + min) / 2;
                      let h = 0, s = 0;
                      if (max !== min) {
                        const d = max - min;
                        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                        else if (max === g) h = ((b - r) / d + 2) / 6;
                        else h = ((r - g) / d + 4) / 6;
                      }
                      return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
                    })() },
                  ].map(({ label, value }) => (
                    <button key={label} onClick={() => copy(value)} className="flex items-center gap-2 text-sm w-full text-left hover:bg-gray-50 rounded px-2 py-0.5">
                      <span className="font-medium w-8">{label}</span>
                      <span className="font-mono text-[var(--color-text-light)]">{value}</span>
                      <span className="ml-auto text-xs">{copied === value ? "✓" : "📋"}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {colors.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Picked Colors</p>
              <div className="flex gap-2 flex-wrap">
                {colors.map((c) => (
                  <button key={c} onClick={() => copy(c)} className="w-10 h-10 rounded-lg border border-gray-200 transition hover:scale-110" style={{ backgroundColor: c }} title={c} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
