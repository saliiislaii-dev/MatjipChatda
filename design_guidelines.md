# Design Guidelines for 맛집찾아 (Restaurant Finder)

## Design Approach
**Reference-Based Approach** - Drawing inspiration from leading food discovery platforms (Airbnb's local experiences, Yelp's restaurant focus, Korean food delivery apps) with emphasis on authenticity, appetite appeal, and trust-building through professional presentation.

## Core Design Principles
- **Appetite-Driven Visuals**: Food photography and vibrant imagery that triggers immediate interest
- **Trust & Credibility**: Professional layout that establishes legitimacy for business partnerships
- **Clear Action Paths**: Three distinct conversion goals requiring clear visual hierarchy
- **Korean Market Sensibility**: Clean, modern aesthetic aligned with Korean web design preferences

## Color Palette

**Primary Brand Colors:**
- Primary: 220 85% 55% (Vibrant Blue - trust and professionalism)
- Primary Dark: 220 90% 45% (for dark mode)

**Accent Colors:**
- Warm Accent: 15 85% 60% (Coral/Salmon - appetizing, friendly)
- Success: 142 70% 45% (Green for confirmations)

**Neutral Scale:**
- Background Light: 0 0% 98%
- Background Dark: 222 47% 11%
- Surface Light: 0 0% 100%
- Surface Dark: 217 33% 17%
- Text Light: 222 47% 11%
- Text Dark: 210 40% 98%

## Typography

**Font Stack:**
- Primary: 'Noto Sans KR', sans-serif (for Korean text, via Google Fonts)
- Secondary: 'Inter', system-ui, sans-serif (for numbers, UI elements)

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Headings: text-3xl md:text-4xl font-bold
- Subsection Headings: text-2xl md:text-3xl font-semibold
- Body Text: text-base md:text-lg leading-relaxed
- Form Labels: text-sm font-medium
- Captions: text-sm text-gray-600 dark:text-gray-400

## Layout System

**Spacing Primitives:**
Core spacing units: 4, 6, 8, 12, 16, 20, 24 (as in p-4, mt-8, gap-6, etc.)
Section padding: py-16 md:py-20 lg:py-24
Container widths: max-w-7xl for full sections, max-w-4xl for forms

**Grid Strategy:**
- Forms: Single column (max-w-2xl) for focused conversion
- Benefits/Features: 2 columns on tablet, 3 columns on desktop
- Testimonials/Social Proof: 2-3 columns grid

## Component Library

**Navigation:**
- Fixed header with logo, navigation links, CTA button
- Smooth scroll to form sections
- Mobile: Hamburger menu with slide-out drawer

**Forms (3 Types - Location Request, Foodie Recruitment, Advertiser Application):**
- Clean white/dark cards with subtle shadow
- Clear labels above inputs
- Input fields: rounded-lg border with focus ring in primary color
- Submit buttons: Full-width, prominent with primary color
- Validation states: red for errors, green for success

**Hero Section:**
- Full-width background with food imagery (high-quality Korean restaurant photos)
- Gradient overlay for text readability: from transparent to rgba(0,0,0,0.6)
- Centered content with compelling headline
- Primary CTA: "맛집 찾기 신청" (large, prominent)
- Secondary CTA: "미식가 지원하기"

**Benefits Sections:**
- Icon + Heading + Description cards
- For "Why use our app": 3-4 benefit cards showing value propositions
- For "Why become a foodie": Qualification badges + benefit highlights
- Use warm accent colors for icons/highlights

**Social Proof:**
- Stats counter: Number of restaurants, foodies, satisfied users
- Trust indicators: Certifications, partnerships (if applicable)

**Footer:**
- Multi-column layout: Company info, Links, Advertiser recruitment form preview/CTA
- Business information clearly displayed (사업자명, 개인정보책임자, 주소)
- Dark background with light text for contrast

**Admin Dashboard:**
- Clean table layout for submitted data
- Tabs or sections for each form type (Location Requests, Foodie Applications, Advertiser Inquiries)
- Search and filter capabilities
- Data cards showing submission counts
- Light theme with data visualization elements

## Images

**Hero Section:**
- Large, appetite-appealing image: High-quality photo of popular Korean dishes or restaurant interior, professionally shot with warm lighting
- Placement: Full-width background hero spanning 70-80vh
- Treatment: Gradient overlay for text legibility

**Section Backgrounds:**
- Food photography: Lifestyle shots of people enjoying meals, authentic Korean restaurant scenes
- Foodie Section: Professional photos of food critics, bloggers with meals
- Use sparingly for visual breaks between form sections

**Icon Set:**
- Use Heroicons for UI elements (search, location, user, building icons)
- Custom food-related icons for benefit cards (fork/knife, star, map marker with food emoji)

## Animations

**Minimal, Purposeful Motion:**
- Form focus states: Subtle input highlight transition
- Button hovers: Slight scale (scale-105) and shadow increase
- Scroll reveals: Fade-in for section content (optional, keep subtle)
- Success states: Gentle check mark animation on form submission

## Responsive Behavior

**Mobile (< 768px):**
- Single column layouts throughout
- Stacked form fields with full-width inputs
- Hero text size reduced, CTA buttons full-width
- Simplified navigation with hamburger menu

**Tablet (768px - 1024px):**
- 2-column grids for benefits
- Forms remain single column for focus
- Balanced padding and spacing

**Desktop (> 1024px):**
- 3-column benefit grids
- Side-by-side content where appropriate
- Maximum container widths for readability
- Enhanced imagery and visual elements

## Dark Mode Implementation

- Consistent dark backgrounds (222 47% 11%) across all pages
- Form inputs: dark surface with lighter borders
- Maintain color contrast ratios (WCAG AA minimum)
- Adjust image overlays for dark theme (lighter gradients)
- Primary colors remain vibrant but slightly desaturated