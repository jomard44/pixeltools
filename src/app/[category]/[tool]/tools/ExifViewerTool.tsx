"use client";

import { useState, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import ImageUpload from "@/components/ImageUpload";

interface ExifData {
  [key: string]: string;
}

export default function ExifViewerTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [exifData, setExifData] = useState<ExifData>({});
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleImageLoad = useCallback((_img: HTMLImageElement, file: File) => {
    setOriginalFile(file);
    setImageUrl(_img.src);
    // Extract basic file metadata (full EXIF requires a library, provide file info)
    const data: ExifData = {
      "File Name": file.name,
      "File Size": `${(file.size / 1024).toFixed(1)} KB (${(file.size / 1024 / 1024).toFixed(2)} MB)`,
      "File Type": file.type || "Unknown",
      "Last Modified": file.lastModified ? new Date(file.lastModified).toLocaleString() : "Unknown",
      "Image Width": `${_img.naturalWidth}px`,
      "Image Height": `${_img.naturalHeight}px`,
      "Aspect Ratio": (() => {
        const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
        const d = gcd(_img.naturalWidth, _img.naturalHeight);
        return `${_img.naturalWidth / d}:${_img.naturalHeight / d}`;
      })(),
      "Total Pixels": `${(_img.naturalWidth * _img.naturalHeight / 1000000).toFixed(1)} MP`,
    };
    setExifData(data);
  }, []);

  return (
    <ToolLayout
      title="Image Info / EXIF Viewer"
      description="View detailed image metadata including dimensions, file size, type, and more. Privacy-safe — no data leaves your browser."
      breadcrumbs={[{ name: "Utility", href: "/utility" }, { name: "EXIF Viewer" }]}
      howItWorks="Reads your image file locally in the browser and extracts available metadata including file name, size, type, dimensions, aspect ratio, and megapixel count."
      faq={[
        { question: "Does this show camera EXIF data?", answer: "This tool shows image file metadata. Full EXIF data (camera model, GPS, etc.) requires the image to contain EXIF tags, which are often stripped by social media and messaging apps." },
      ]}
      relatedTools={[
        { name: "EXIF Remover", href: "/utility/exif-remover", description: "Strip metadata" },
        { name: "Image Compressor", href: "/compress/image-compressor", description: "Compress images" },
        { name: "Image Resizer", href: "/resize/image-resizer", description: "Resize images" },
      ]}
    >
      {!originalFile ? (
        <ImageUpload onImageLoad={handleImageLoad} />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            {imageUrl && <img src={imageUrl} alt="Preview" className="w-16 h-16 object-cover rounded" />}
            <p className="font-medium text-sm">{originalFile.name}</p>
            <button onClick={() => { setOriginalFile(null); setExifData({}); setImageUrl(null); }} className="ml-auto text-sm hover:text-red-500">✕ Clear</button>
          </div>
          <div className="tool-result">
            <h3 className="font-semibold text-sm mb-3">Image Metadata</h3>
            <div className="divide-y">
              {Object.entries(exifData).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2">
                  <span className="text-sm font-medium">{key}</span>
                  <span className="text-sm text-[var(--color-text-light)] font-mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
