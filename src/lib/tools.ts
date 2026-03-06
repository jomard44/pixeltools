export interface Tool {
  name: string;
  slug: string;
  description: string;
  category: string;
  categorySlug: string;
  icon: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  {
    name: "Compress",
    slug: "compress",
    description: "Reduce image file sizes without losing quality. JPEG, PNG, WebP & more.",
    icon: "📦",
  },
  {
    name: "Resize",
    slug: "resize",
    description: "Resize, crop, and adjust image dimensions for any platform.",
    icon: "📐",
  },
  {
    name: "Convert",
    slug: "convert",
    description: "Convert between image formats — PNG, JPG, WebP, HEIC, SVG, PDF & more.",
    icon: "🔄",
  },
  {
    name: "Background",
    slug: "background",
    description: "Remove, replace, or blur image backgrounds instantly.",
    icon: "✂️",
  },
  {
    name: "Effects",
    slug: "effects",
    description: "Apply filters, blur, sharpen, and color adjustments to your photos.",
    icon: "✨",
  },
  {
    name: "Edit",
    slug: "edit",
    description: "Rotate, flip, split, merge, and transform your images.",
    icon: "🖼️",
  },
  {
    name: "Text & Watermark",
    slug: "text",
    description: "Add text, watermarks, captions, and logos to your images.",
    icon: "✍️",
  },
  {
    name: "Colors",
    slug: "colors",
    description: "Pick colors, generate palettes, and adjust color properties.",
    icon: "🎨",
  },
  {
    name: "Utility",
    slug: "utility",
    description: "EXIF viewer, favicon generator, QR codes, OCR, and more.",
    icon: "🛠️",
  },
  {
    name: "GIF & Animation",
    slug: "gif",
    description: "Create, compress, resize, and edit animated GIFs.",
    icon: "🎬",
  },
];

export const tools: Tool[] = [
  // Compress
  {
    name: "Image Compressor",
    slug: "image-compressor",
    description: "Reduce image file size while maintaining quality. Supports JPEG, PNG, and WebP.",
    category: "Compress",
    categorySlug: "compress",
    icon: "📦",
  },
  {
    name: "PNG Compressor",
    slug: "png-compressor",
    description: "Compress PNG images with lossless and lossy compression options.",
    category: "Compress",
    categorySlug: "compress",
    icon: "🖼️",
  },
  {
    name: "JPEG Compressor",
    slug: "jpeg-compressor",
    description: "Compress JPEG images with adjustable quality slider and real-time preview.",
    category: "Compress",
    categorySlug: "compress",
    icon: "📸",
  },

  // Resize
  {
    name: "Image Resizer",
    slug: "image-resizer",
    description: "Resize images by pixels, percentage, or preset dimensions. Maintain aspect ratio.",
    category: "Resize",
    categorySlug: "resize",
    icon: "📐",
  },
  {
    name: "Image Cropper",
    slug: "image-cropper",
    description: "Crop images with free-form selection or preset aspect ratios.",
    category: "Resize",
    categorySlug: "resize",
    icon: "✂️",
  },
  {
    name: "Profile Picture Maker",
    slug: "profile-picture-maker",
    description: "Create perfect circle-cropped profile pictures for social media.",
    category: "Resize",
    categorySlug: "resize",
    icon: "👤",
  },

  // Convert
  {
    name: "PNG to JPG",
    slug: "png-to-jpg",
    description: "Convert PNG images to JPG format with adjustable quality settings.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "JPG to PNG",
    slug: "jpg-to-png",
    description: "Convert JPG images to PNG format with transparency support.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "WebP to PNG",
    slug: "webp-to-png",
    description: "Convert WebP images to widely-supported PNG format.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "WebP to JPG",
    slug: "webp-to-jpg",
    description: "Convert WebP images to JPG format for universal compatibility.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "PNG to WebP",
    slug: "png-to-webp",
    description: "Convert PNG images to WebP for smaller file sizes and faster web loading.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "JPG to WebP",
    slug: "jpg-to-webp",
    description: "Convert JPG images to modern WebP format for better web performance.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "SVG to PNG",
    slug: "svg-to-png",
    description: "Convert SVG vector graphics to PNG raster images at any resolution.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔄",
  },
  {
    name: "Image to Base64",
    slug: "image-to-base64",
    description: "Convert any image to Base64 encoded string for embedding in code.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🔤",
  },
  {
    name: "Base64 to Image",
    slug: "base64-to-image",
    description: "Convert Base64 encoded strings back to downloadable images.",
    category: "Convert",
    categorySlug: "convert",
    icon: "🖼️",
  },

  // Background
  {
    name: "Background Remover",
    slug: "background-remover",
    description: "Remove image backgrounds automatically with AI-powered detection.",
    category: "Background",
    categorySlug: "background",
    icon: "✂️",
  },
  {
    name: "White Background Maker",
    slug: "white-background-maker",
    description: "Replace any background with pure white — perfect for product photos and e-commerce.",
    category: "Background",
    categorySlug: "background",
    icon: "⬜",
  },

  // Effects
  {
    name: "Photo Filters",
    slug: "photo-filters",
    description: "Apply Instagram-style filters — Vintage, B&W, Sepia, Warm, Cool, and more.",
    category: "Effects",
    categorySlug: "effects",
    icon: "✨",
  },
  {
    name: "Black & White",
    slug: "black-and-white",
    description: "Convert photos to beautiful black and white with adjustable intensity.",
    category: "Effects",
    categorySlug: "effects",
    icon: "⚫",
  },
  {
    name: "Blur Image",
    slug: "blur-image",
    description: "Apply Gaussian blur with adjustable intensity. Blur entire image or specific areas.",
    category: "Effects",
    categorySlug: "effects",
    icon: "🌫️",
  },
  {
    name: "Brightness & Contrast",
    slug: "brightness-contrast",
    description: "Adjust image brightness and contrast with real-time preview.",
    category: "Effects",
    categorySlug: "effects",
    icon: "☀️",
  },
  {
    name: "Sharpen Image",
    slug: "sharpen-image",
    description: "Enhance image clarity and sharpness with adjustable intensity.",
    category: "Effects",
    categorySlug: "effects",
    icon: "🔍",
  },
  {
    name: "Pixelate Image",
    slug: "pixelate-image",
    description: "Pixelate images for privacy, censoring, or retro pixel art effects.",
    category: "Effects",
    categorySlug: "effects",
    icon: "🟩",
  },

  // Edit
  {
    name: "Image Rotator",
    slug: "image-rotator",
    description: "Rotate images by 90°, 180°, or any custom angle with precision.",
    category: "Edit",
    categorySlug: "edit",
    icon: "🔃",
  },
  {
    name: "Image Flipper",
    slug: "image-flipper",
    description: "Flip images horizontally or vertically with one click.",
    category: "Edit",
    categorySlug: "edit",
    icon: "↔️",
  },
  {
    name: "Add Border",
    slug: "add-border",
    description: "Add colored borders and frames to your images with custom width and color.",
    category: "Edit",
    categorySlug: "edit",
    icon: "🖼️",
  },
  {
    name: "Round Corners",
    slug: "round-corners",
    description: "Add rounded corners to images with adjustable radius.",
    category: "Edit",
    categorySlug: "edit",
    icon: "⬜",
  },

  // Text & Watermark
  {
    name: "Add Text to Image",
    slug: "add-text-to-image",
    description: "Add customizable text overlay with fonts, colors, size, and positioning controls.",
    category: "Text & Watermark",
    categorySlug: "text",
    icon: "✍️",
  },
  {
    name: "Watermark Maker",
    slug: "watermark-maker",
    description: "Add text watermarks to protect your images. Adjustable opacity and position.",
    category: "Text & Watermark",
    categorySlug: "text",
    icon: "💧",
  },
  {
    name: "Meme Generator",
    slug: "meme-generator",
    description: "Create memes with top and bottom text in classic meme format.",
    category: "Text & Watermark",
    categorySlug: "text",
    icon: "😂",
  },

  // Colors
  {
    name: "Color Picker",
    slug: "color-picker",
    description: "Extract colors from any image. Get HEX, RGB, and HSL values instantly.",
    category: "Colors",
    categorySlug: "colors",
    icon: "🎨",
  },
  {
    name: "Color Palette Generator",
    slug: "color-palette-generator",
    description: "Generate beautiful color palettes from any image automatically.",
    category: "Colors",
    categorySlug: "colors",
    icon: "🎨",
  },
  {
    name: "Invert Colors",
    slug: "invert-colors",
    description: "Invert all colors in an image to create a negative effect.",
    category: "Colors",
    categorySlug: "colors",
    icon: "🔀",
  },

  // Utility
  {
    name: "EXIF Viewer",
    slug: "exif-viewer",
    description: "View all metadata and EXIF data from your photos — camera, GPS, date, and more.",
    category: "Utility",
    categorySlug: "utility",
    icon: "📋",
  },
  {
    name: "EXIF Remover",
    slug: "exif-remover",
    description: "Strip all metadata from images for privacy. Remove GPS, camera info, and more.",
    category: "Utility",
    categorySlug: "utility",
    icon: "🗑️",
  },
  {
    name: "Favicon Generator",
    slug: "favicon-generator",
    description: "Generate favicons from any image — 16×16 to 512×512 in ICO and PNG formats.",
    category: "Utility",
    categorySlug: "utility",
    icon: "⭐",
  },
  {
    name: "QR Code Generator",
    slug: "qr-code-generator",
    description: "Generate QR codes for URLs, text, WiFi, and more with custom colors.",
    category: "Utility",
    categorySlug: "utility",
    icon: "📱",
  },
  {
    name: "Image DPI Changer",
    slug: "image-dpi-changer",
    description: "Change image DPI/PPI for print-ready output — 72, 150, 300, or custom DPI.",
    category: "Utility",
    categorySlug: "utility",
    icon: "🖨️",
  },

  // GIF
  {
    name: "GIF Compressor",
    slug: "gif-compressor",
    description: "Reduce GIF file size while maintaining animation quality.",
    category: "GIF & Animation",
    categorySlug: "gif",
    icon: "🎬",
  },
  {
    name: "GIF Resizer",
    slug: "gif-resizer",
    description: "Resize animated GIFs while preserving all frames and animation timing.",
    category: "GIF & Animation",
    categorySlug: "gif",
    icon: "📐",
  },
];

export function getToolsByCategory(categorySlug: string): Tool[] {
  return tools.filter((t) => t.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
