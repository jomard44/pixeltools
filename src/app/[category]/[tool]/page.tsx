import { tools } from "@/lib/tools";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Import all tool components
import ImageCompressorTool from "./tools/ImageCompressorTool";
import PNGCompressorTool from "./tools/PNGCompressorTool";
import JPEGCompressorTool from "./tools/JPEGCompressorTool";
import ImageResizerTool from "./tools/ImageResizerTool";
import ImageCropperTool from "./tools/ImageCropperTool";
import ProfilePictureMakerTool from "./tools/ProfilePictureMakerTool";
import PNGToJPGTool from "./tools/PNGToJPGTool";
import JPGToPNGTool from "./tools/JPGToPNGTool";
import WebPToPNGTool from "./tools/WebPToPNGTool";
import WebPToJPGTool from "./tools/WebPToJPGTool";
import PNGToWebPTool from "./tools/PNGToWebPTool";
import JPGToWebPTool from "./tools/JPGToWebPTool";
import SVGToPNGTool from "./tools/SVGToPNGTool";
import ImageToBase64Tool from "./tools/ImageToBase64Tool";
import Base64ToImageTool from "./tools/Base64ToImageTool";
import BackgroundRemoverTool from "./tools/BackgroundRemoverTool";
import WhiteBackgroundMakerTool from "./tools/WhiteBackgroundMakerTool";
import PhotoFiltersTool from "./tools/PhotoFiltersTool";
import BlackAndWhiteTool from "./tools/BlackAndWhiteTool";
import BlurImageTool from "./tools/BlurImageTool";
import BrightnessContrastTool from "./tools/BrightnessContrastTool";
import SharpenImageTool from "./tools/SharpenImageTool";
import PixelateImageTool from "./tools/PixelateImageTool";
import ImageRotatorTool from "./tools/ImageRotatorTool";
import ImageFlipperTool from "./tools/ImageFlipperTool";
import AddBorderTool from "./tools/AddBorderTool";
import RoundCornersTool from "./tools/RoundCornersTool";
import AddTextTool from "./tools/AddTextTool";
import WatermarkMakerTool from "./tools/WatermarkMakerTool";
import MemeGeneratorTool from "./tools/MemeGeneratorTool";
import ColorPickerTool from "./tools/ColorPickerTool";
import ColorPaletteGeneratorTool from "./tools/ColorPaletteGeneratorTool";
import InvertColorsTool from "./tools/InvertColorsTool";
import ExifViewerTool from "./tools/ExifViewerTool";
import ExifRemoverTool from "./tools/ExifRemoverTool";
import FaviconGeneratorTool from "./tools/FaviconGeneratorTool";
import QRCodeGeneratorTool from "./tools/QRCodeGeneratorTool";
import DPIChangerTool from "./tools/DPIChangerTool";
import GIFCompressorTool from "./tools/GIFCompressorTool";
import GIFResizerTool from "./tools/GIFResizerTool";

const toolComponents: Record<string, React.ComponentType> = {
  "image-compressor": ImageCompressorTool,
  "png-compressor": PNGCompressorTool,
  "jpeg-compressor": JPEGCompressorTool,
  "image-resizer": ImageResizerTool,
  "image-cropper": ImageCropperTool,
  "profile-picture-maker": ProfilePictureMakerTool,
  "png-to-jpg": PNGToJPGTool,
  "jpg-to-png": JPGToPNGTool,
  "webp-to-png": WebPToPNGTool,
  "webp-to-jpg": WebPToJPGTool,
  "png-to-webp": PNGToWebPTool,
  "jpg-to-webp": JPGToWebPTool,
  "svg-to-png": SVGToPNGTool,
  "image-to-base64": ImageToBase64Tool,
  "base64-to-image": Base64ToImageTool,
  "background-remover": BackgroundRemoverTool,
  "white-background-maker": WhiteBackgroundMakerTool,
  "photo-filters": PhotoFiltersTool,
  "black-and-white": BlackAndWhiteTool,
  "blur-image": BlurImageTool,
  "brightness-contrast": BrightnessContrastTool,
  "sharpen-image": SharpenImageTool,
  "pixelate-image": PixelateImageTool,
  "image-rotator": ImageRotatorTool,
  "image-flipper": ImageFlipperTool,
  "add-border": AddBorderTool,
  "round-corners": RoundCornersTool,
  "add-text-to-image": AddTextTool,
  "watermark-maker": WatermarkMakerTool,
  "meme-generator": MemeGeneratorTool,
  "color-picker": ColorPickerTool,
  "color-palette-generator": ColorPaletteGeneratorTool,
  "invert-colors": InvertColorsTool,
  "exif-viewer": ExifViewerTool,
  "exif-remover": ExifRemoverTool,
  "favicon-generator": FaviconGeneratorTool,
  "qr-code-generator": QRCodeGeneratorTool,
  "image-dpi-changer": DPIChangerTool,
  "gif-compressor": GIFCompressorTool,
  "gif-resizer": GIFResizerTool,
};

type Params = Promise<{ category: string; tool: string }>;

export async function generateStaticParams() {
  return tools.map((tool) => ({
    category: tool.categorySlug,
    tool: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { tool } = await params;
  const toolData = tools.find((t) => t.slug === tool);
  if (!toolData) return {};
  return {
    title: `${toolData.name} — Free Online ${toolData.name}`,
    description: toolData.description,
    openGraph: {
      title: `${toolData.name} | PixelTools`,
      description: toolData.description,
    },
  };
}

export default async function ToolPage({ params }: { params: Params }) {
  const { tool } = await params;
  const Component = toolComponents[tool];
  if (!Component) notFound();
  return <Component />;
}
