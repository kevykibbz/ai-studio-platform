# Dashboard Documentation

## Overview
The VisionForge AI dashboard is a modern, TypeScript-based interface for authenticated users to create and manage AI-generated content. Built with Next.js 15, React 19, and Tailwind CSS, it features a dark glassmorphism design system with indigo/purple accents.

## Structure

### Layout Component
**Location:** `components/dashboard/DashboardLayout.tsx`

The main layout wrapper that provides:
- Collapsible sidebar navigation (280px width)
- Logo and credits display with progress bar
- 6 navigation menu items
- Top search bar
- Notification bell
- User avatar
- Mobile responsive hamburger menu
- Sign out button

### Reusable Components

#### StatCard
**Location:** `components/dashboard/StatCard.tsx`

Displays key metrics with:
- Icon with customizable color (indigo, purple, emerald, cyan)
- Title and value
- Trend indicator (up/down percentage)
- Gradient background effects
- Glassmorphism styling

#### GenerationCard
**Location:** `components/dashboard/GenerationCard.tsx`

Shows AI-generated media with:
- Thumbnail image display
- Type badge (image/video)
- Status badge (completed/processing/failed)
- Hover overlay with action buttons (view, download)
- Delete functionality
- Loading state for processing items
- Error state display

### Dashboard Pages

#### Main Dashboard (`/dashboard`)
**Location:** `app/dashboard/page.tsx`

Features:
- Welcome message
- 4 stat cards (Total Generations, Credits Remaining, Storage Used, API Calls)
- Quick action cards (Create Image, Create Video, My Library)
- Recent creations grid (4 latest items)
- Usage chart placeholder
- Mock data for development

#### Create Image (`/dashboard/create/image`)
**Location:** `app/dashboard/create/image/page.tsx`

Features:
- Large prompt textarea (1000 char limit)
- Negative prompt input
- 6 style options (Realistic, Artistic, Anime, 3D Render, Sketch, Fantasy)
- 4 aspect ratio options (1:1, 16:9, 9:16, 4:3)
- Quality selector (Standard 1 credit, HD 2 credits)
- Live preview area
- Settings summary
- Credit cost display
- Generate button with loading state
- Sticky preview panel on desktop

#### Create Video (`/dashboard/create/video`)
**Location:** `app/dashboard/create/video/page.tsx`

Features:
- Prompt textarea
- 4 video styles (Cinematic, Animated, Timelapse, Slow Motion)
- 4 duration options (3s, 5s, 10s, 15s) with credit costs
- 3 aspect ratios (16:9, 9:16, 1:1)
- Advanced settings (FPS selector, Motion intensity slider)
- Preview area with video aspect ratio
- Tips section for better results
- Generate button with extended loading time

#### Library (`/dashboard/library`)
**Location:** `app/dashboard/library/page.tsx`

Features:
- 4 stat cards overview (Total, Images, Videos, Processing)
- Search by prompt
- Filter by type (all/image/video)
- Filter by status (all/completed/processing/failed)
- Sort options (newest, oldest, name)
- Grid display using GenerationCard components
- Empty state with "Clear Filters" and "Create New" buttons
- Responsive grid (1-4 columns based on screen size)
- Mock library of 8 items

#### Profile (`/dashboard/profile`)
**Location:** `app/dashboard/profile/page.tsx`

Features:
- Large profile card with avatar (editable on hover)
- Plan badge (Pro Plan)
- Member since date
- Edit mode toggle
- Account details form (Name, Email, Company, Role)
- Usage statistics (3 metric cards)
- Storage usage progress bar
- API access section with key display
- Copy/Regenerate API key buttons
- Documentation link
- Danger zone (Delete Account)

#### Settings (`/dashboard/settings`)
**Location:** `app/dashboard/settings/page.tsx`

Features:
- Tabbed navigation (General, Notifications, Billing, Security)
- **General Tab:**
  - Language selector
  - Timezone selector
  - Default quality preference
- **Notifications Tab:**
  - 5 toggle switches for notification types
  - Email preferences
- **Billing Tab:**
  - Current plan overview with renewal date
  - Payment method display (last 4 digits)
  - Add/update payment options
  - Billing history table with download buttons
- **Security Tab:**
  - Change password form
  - Two-factor authentication toggle
  - Active sessions list with revoke option

## Design System

### Colors
- Background: `#050510`
- Primary Accent: Indigo-600 (`#6366F1`)
- Secondary Accent: Purple-600
- Success: Emerald-600
- Info: Cyan-600
- Danger: Red-600

### Typography
- Font: Inter (weights 300-800)
- Headings: Bold, white
- Body: Regular, slate-400
- Labels: Medium, slate-300

### Components
- Cards: `bg-white/5 backdrop-blur-xl border border-white/10`
- Buttons: Height `h-11`, no rounded corners
- Inputs: Height `h-11`, no rounded corners
- Glassmorphism: Backdrop blur with gradient blur effects
- Hover states: Border color change + background opacity

## TypeScript Types

**Location:** `types/dashboard.ts`

Defined interfaces:
- `DashboardStats` - Overview metrics
- `RecentGeneration` - Generated content items
- `ChartData` - Analytics data points
- `UserProfile` - User account information
- `GenerationRequest` - Creation form data
- `LibraryItem` - Extended generation data with downloads

## Navigation Routes

```
/dashboard                      → Main dashboard
/dashboard/create/image         → Image generation
/dashboard/create/video         → Video generation
/dashboard/library              → Content library
/dashboard/profile              → User profile
/dashboard/settings             → Account settings
/billing                        → Upgrade plans (from credits widget)
```

## Mock Data Usage

All pages currently use mock data for:
- User statistics
- Generation history
- Credits and billing info
- API keys
- Usage metrics

This allows for full UI testing before backend integration.

## Next Steps

1. **Authentication**
   - Implement NextAuth.js or similar
   - Protect dashboard routes
   - Add login redirect

2. **API Integration**
   - Connect to AI generation backend
   - Implement file upload/download
   - Real-time status updates

3. **Database**
   - User accounts table
   - Generations table
   - Billing/subscription records

4. **Charts**
   - Add charting library (Recharts or Chart.js)
   - Implement usage analytics
   - Credit consumption graphs

5. **Real-time Updates**
   - WebSocket for generation status
   - Live credit balance updates
   - Notification system

6. **File Management**
   - Cloud storage integration (AWS S3/Azure Blob)
   - Download functionality
   - Batch operations

## Mobile Responsiveness

All pages are fully responsive with:
- Collapsible sidebar on mobile
- Hamburger menu toggle
- Stacked layouts on small screens
- Touch-friendly buttons and controls
- Optimized grid layouts (1-4 columns)

## Performance Considerations

- Client-side rendering with "use client" directive
- Images use Next.js Image component for optimization
- Lazy loading for generation thumbnails
- Sticky positioning for preview panels
- Efficient state management with React hooks
