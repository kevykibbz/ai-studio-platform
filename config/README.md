# Site Configuration

This directory contains the centralized configuration for the VisionForge AI platform.

## Files

### `site.ts`
Contains all site-wide constants and configuration:
- **Brand Identity**: Site name, tagline, description
- **Links**: Social media and external links
- **Features**: Product features and limits (free tier, AI models count)

## Usage

Import the config in any component or page:

```tsx
import { siteConfig } from '@/config/site';

// Use in your component
<h1>{siteConfig.name}</h1>
<p>{siteConfig.description}</p>
```

## Important Notes

⚠️ **Always use `siteConfig` instead of hardcoding values!**

This ensures:
- Consistent branding across all pages
- Easy updates (change once, update everywhere)
- Maintainable codebase
- Proper theme adherence

## Examples

```tsx
// ✅ CORRECT
import { siteConfig } from '@/config/site';
<span>{siteConfig.name}</span>

// ❌ WRONG
<span>VisionForge AI</span>
```

## Updating Config

When you need to change the site name, features, or any branding:
1. Edit `config/site.ts`
2. All pages will automatically use the updated values
3. No need to search and replace across multiple files
