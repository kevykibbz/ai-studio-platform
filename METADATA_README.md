# VisionForge AI - Metadata Configuration Guide

## 📝 Overview
This project includes comprehensive SEO and metadata configuration for optimal search engine visibility and social media sharing.

## 🗂️ Configuration Files

### 1. **config/site.ts**
Central configuration for all site metadata. Easy to modify in one place.

**What to update:**
- `name`: Site name
- `description`: Main site description
- `url`: Production URL
- `keywords`: SEO keywords array
- `author`: Author information
- `social`: Social media handles
- `links`: Social media URLs
- `contact`: Contact information
- `ogImage`: Open Graph image path (1200x630px recommended)
- `twitterImage`: Twitter card image path (1200x675px recommended)
- `manifest.themeColor`: Brand color
- `manifest.backgroundColor`: App background color

### 2. **public/site.webmanifest**
PWA manifest for installable web app support.

**What to update:**
- `name`: Full app name
- `short_name`: Short name for home screen
- `description`: App description
- `theme_color`: Theme color (match site config)
- `background_color`: Splash screen background
- `icons`: Path to app icons
- `shortcuts`: Quick actions from home screen

### 3. **app/layout.tsx**
Root layout with comprehensive metadata implementation.

**Includes:**
- SEO metadata
- Open Graph tags
- Twitter Card tags
- Icons and manifest links
- Mobile app meta tags
- Robots directives

### 4. **app/not-found.tsx**
Custom 404 error page with branding and navigation.

## 🎨 Icons Required

Place icons in `public/icons/web/`:
- `favicon.ico` (32x32 or 16x16)
- `icon-192.png` (192x192px)
- `icon-512.png` (512x512px)
- `icon-192-maskable.png` (192x192px with safe zone)
- `icon-512-maskable.png` (512x512px with safe zone)
- `apple-touch-icon.png` (180x180px)

Place OG images in `public/images/`:
- `og-image.png` (1200x630px) - Open Graph
- `twitter-image.png` (1200x675px) - Twitter Card

## 🔍 SEO Keywords

Current keywords in `config/site.ts`:
- AI image generation
- AI video creation
- Text to image
- AI art generator
- Artificial intelligence
- Creative AI tools
- AI photo editor
- Machine learning
- Deep learning
- Generative AI
- AI content creation
- Digital art
- AI design tool
- Image synthesis
- Neural network art

**To add more:** Update the `keywords` array in `config/site.ts`

## 🌐 Social Media

### Open Graph (Facebook, LinkedIn, Discord)
- Automatically generated from `siteConfig`
- Images should be 1200x630px
- Update `ogImage` path in config

### Twitter Cards
- Card type: `summary_large_image`
- Images should be 1200x675px
- Update `twitterImage` path in config
- Set `twitter` handle in social config

## 📱 PWA (Progressive Web App)

The site can be installed as an app on mobile devices:

1. **Manifest**: `/public/site.webmanifest`
2. **Icons**: Must have 192px and 512px versions
3. **Theme colors**: Match your brand
4. **Shortcuts**: Quick actions (customize in manifest)

## 🤖 Robots & Crawlers

Configuration in `app/layout.tsx`:
- `index: true` - Allow search engines
- `follow: true` - Follow links
- Enhanced Google Bot directives

To block crawlers, change to `false`.

## ✅ Checklist

- [ ] Update site name in `config/site.ts`
- [ ] Set production URL in `config/site.ts`
- [ ] Add SEO keywords in `config/site.ts`
- [ ] Set social media handles
- [ ] Create and add `og-image.png` (1200x630)
- [ ] Create and add `twitter-image.png` (1200x675)
- [ ] Ensure all icons exist in `/public/icons/web/`
- [ ] Update contact information
- [ ] Test 404 page at `/random-url`
- [ ] Validate manifest at `/site.webmanifest`
- [ ] Test Open Graph with [OpenGraph.xyz](https://www.opengraph.xyz/)
- [ ] Test Twitter Card with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## 🚀 Testing

1. **Metadata**: View page source and check `<head>` tags
2. **Manifest**: Navigate to `/site.webmanifest`
3. **404 Page**: Visit any invalid URL like `/test-404`
4. **Icons**: Check browser tab, bookmarks, mobile home screen
5. **PWA**: Try "Add to Home Screen" on mobile
6. **Social**: Use social media debugger tools

## 📊 Analytics Ready

To add Google Analytics or other tracking:
1. Add script in `app/layout.tsx` `<head>` section
2. Or use Next.js `Script` component
3. Update privacy policy accordingly

## 🔒 Security Headers

Consider adding these headers in `next.config.ts`:
- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy

## 💡 Tips

1. **Images**: Compress OG images to < 1MB
2. **Keywords**: Don't over-optimize, keep natural
3. **Description**: Keep under 160 characters for Google
4. **Title**: Keep under 60 characters for Google
5. **Test**: Always test on real devices and social platforms

## 📞 Support

For questions or issues, contact: hello@visionforge.ai
