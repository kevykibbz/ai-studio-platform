export const siteConfig = {
  name: "VisionForge AI",
  shortName: "VisionForge",
  tagline: "AI",
  description: "A suite of magical AI tools. Generate original images at scale, modify photos, expand pictures beyond their original or create custom AI models.",
  tagline_full: "Create amazing photos with the power of AI",
  url: "https://visionforge.ai",
  
  // SEO Metadata
  keywords: [
    "AI image generation",
    "AI video creation",
    "text to image",
    "AI art generator",
    "artificial intelligence",
    "creative AI tools",
    "AI photo editor",
    "machine learning",
    "deep learning",
    "generative AI",
    "AI content creation",
    "digital art",
    "AI design tool",
    "image synthesis",
    "neural network art"
  ],
  
  author: {
    name: "VisionForge AI Team",
    email: "hello@visionforge.ai",
    url: "https://visionforge.ai/about"
  },
  
  social: {
    twitter: "@visionforgeai",
    twitterHandle: "@visionforgeai",
    twitterCard: "summary_large_image"
  },
  
  links: {
    twitter: "https://twitter.com/visionforgeai",
    discord: "https://discord.gg/visionforgeai",
    github: "https://github.com/visionforgeai",
    linkedin: "https://linkedin.com/company/visionforgeai",
    instagram: "https://instagram.com/visionforgeai",
    facebook: "https://facebook.com/visionforgeai"
  },
  
  features: {
    freeImagesPerMonth: 100,
    aiModelsCount: "10+",
  },
  
  // Manifest & PWA
  manifest: {
    themeColor: "#6366f1",
    backgroundColor: "#050510",
    display: "standalone",
    orientation: "portrait-primary",
    scope: "/",
    startUrl: "/",
    categories: ["productivity", "graphics", "photo", "entertainment"]
  },
  
  // Contact
  contact: {
    email: "hello@visionforge.ai",
    phone: "+1 (555) 123-4567",
    address: "San Francisco, CA 94102"
  },
  
  // OG Images
  ogImage: "/images/og-image.png",
  twitterImage: "/images/twitter-image.png",
  
  // Logo & Icons
  logo: "/icons/web/icon-512.png",
  logoSmall: "/icons/web/icon-192.png",
  favicon: "/icons/web/favicon.ico",
  appleTouchIcon: "/icons/web/apple-touch-icon.png"
} as const;
