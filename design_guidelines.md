# Design Guidelines: Pandit Dr. Kashinath Mishra Ji Official Website

## Design Approach

**Hybrid Approach: Sacred Heritage meets Modern Accessibility**

Drawing inspiration from traditional Hindu spiritual platforms while incorporating modern web patterns for information density. The design must convey divine gravitas and scholarly authority while remaining accessible to global audiences seeking spiritual guidance.

**Core Principle**: Create a digital sanctuary that honors Sanatan Dharma's sacred traditions while making profound spiritual teachings accessible to modern seekers worldwide.

---

## Typography System

**Primary Font**: Noto Serif (Google Fonts) - Scholarly, traditional, excellent for Sanskrit/Devanagari script support
**Secondary Font**: Inter (Google Fonts) - Clean, modern readability for body text and UI elements

**Hierarchy**:
- Hero/Main Headings: Noto Serif, 48-72px (desktop), 32-40px (mobile), font-weight 700
- Section Headings: Noto Serif, 36-48px (desktop), 28-32px (mobile), font-weight 600
- Subsections: Noto Serif, 24-32px, font-weight 600
- Body Text: Inter, 16-18px, font-weight 400, line-height 1.7 for readability
- Sacred Quotes/Prophecies: Noto Serif, 20-24px, font-weight 500, italic
- Navigation: Inter, 14-16px, font-weight 500
- Buttons/CTAs: Inter, 16px, font-weight 600, uppercase tracking

---

## Layout System

**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section vertical padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 for grids, gap-6 for cards
- Content containers: max-w-7xl for full-width sections, max-w-4xl for reading content
- Generous whitespace around sacred imagery and divine symbols

**Grid Strategy**:
- Hero: Full-width single column focus
- Biography timeline: 2-column alternating layout (desktop), single column (mobile)
- Books/Publications: 3-column grid (lg:grid-cols-3 md:grid-cols-2 grid-cols-1)
- Video gallery: 3-column masonry-style grid
- Features/Teachings: 2-column split layouts
- Articles/Q&A: Single column max-w-prose for optimal reading

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Sticky header with logo (OM symbol + "Pandit Kashinath Mishra Ji" text)
- Horizontal menu with dropdowns for major sections
- Language selector (globe icon) with elegant dropdown
- CTA buttons: "Contact Panditji" and "Download Trisandhya"
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
**Sacred Introduction**: 
- Large portrait photograph of Pandit Kashinath Mishra Ji (right side, 40% width)
- Left side (60%): Divine mission statement, key prophecy, primary CTAs
- Overlay of subtle sacred geometry pattern (lotus, OM)
- Height: 85vh with content centered vertically
- Include Trident (Tripunda) symbol visualization prominently

### Cards & Content Blocks

**Book Cards**:
- Elevated card design with book cover image
- Language badges (small pills showing available languages)
- Amazon link button with external link icon
- Hover: Subtle lift effect (shadow deepening)

**Video Cards**:
- YouTube thumbnail with play icon overlay
- Video title and duration
- Channel badge
- Modal or embedded player on click

**Prophecy/Teaching Cards**:
- Sacred border treatment (subtle decorative corners)
- Sanskrit/Odia text with English translation
- Source attribution in smaller text
- Background: Very subtle texture

**Biography Timeline**:
- Alternating left-right milestone cards
- Year markers with connecting vertical line
- Divine symbol icons for major life events
- Rich imagery: childhood photos, Goddess Birja, protest images, family photos

### Forms & Interactive Elements

**Contact Form**:
- Two-column layout: Form fields (left) + Contact info with WhatsApp/Phone/Google Meet (right)
- Large input fields with clear labels
- Floating labels for modern feel
- Submit button: Prominent with sacred symbol

**Language Selector**:
- Dropdown with flag icons
- Current language displayed
- Smooth transition animations

### Social Media Integration Hub
**Dedicated Section**:
- Large icon buttons for each platform (YouTube, Instagram, X, WhatsApp)
- Follower counts displayed
- Recent posts preview (Instagram feed widget)
- Linktree integration prominent

### Trisandhya Section
**Sacred Practice Guide**:
- Three-column timing cards (Morning, Afternoon, Evening)
- Clock icons with exact timings
- Four principles displayed as elegant cards with numbering
- Download PDF button (large, prominent)
- Mantra text in both Devanagari and transliteration
- Embedded audio player for pronunciation guide

### Questions & Answers
**Accordion Component**:
- Expandable FAQ sections
- Sacred question mark icon
- Smooth expand/collapse animations
- "Ask Your Question" CTA prominently placed

### Testimonials/Divine Experiences
**Experience Cards**:
- Quote-style layouts with large quotation marks
- Devotee name and location
- Photo (if available)
- Star/lotus rating system for impact level
- Masonry grid layout for varied card heights

### Footer
**Comprehensive Information Hub**:
- Four-column layout: About, Quick Links, Books, Connect
- Newsletter signup: "Receive Divine Updates"
- Social media icons
- Trust badges: "40 Years Research", "Honorary Doctorate", "600-Year Sacred Tradition"
- Copyright with sacred OM symbol
- WhatsApp floating button (bottom-right corner, sticky)

---

## Visual Treatment Principles

**Sacred Aesthetic**:
- Use traditional Hindu decorative motifs sparingly (lotus borders, OM symbols, divine chakras)
- Incorporate sacred geometry patterns as subtle backgrounds
- Trident (Tripunda) symbol featured prominently in branding
- Images should include: Panditji's portrait, Goddess Birja, sacred scriptures, katha events, devotees

**Depth & Hierarchy**:
- Elevated cards with subtle shadows (shadow-lg on hover)
- Layered sections with alternating visual weights
- Sacred content gets extra visual prominence (borders, backgrounds)

**Borders & Dividers**:
- Decorative corner treatments for important cards
- Subtle dividing lines between major sections
- Sacred borders for prophecy text blocks

---

## Images

**Hero Section**: Professional portrait of Pandit Kashinath Mishra Ji (right side, showing Trident mark if visible), warm lighting, traditional attire, dignified pose

**Biography Section**: Multiple images including childhood photos, family, Goddess Birja temple, protest documentation, katha events, book launches, Google Meet sessions

**Books Section**: High-quality book cover images for all Bhavishya Malika volumes in different languages

**Trisandhya Section**: Sacred imagery of sunrise/sunset, traditional worship setup, devotees practicing

**Video Gallery**: YouTube thumbnails from podcast appearances and katha discourses

**Testimonials**: Devotee photos where available, or placeholder avatars with traditional patterns

**Background Elements**: Subtle sacred geometry patterns, lotus motifs, sunrise imagery for divine awakening theme

---

## Accessibility & Multi-language

- Language selector prominently placed in header
- All content sections structured for easy translation
- Right-to-left (RTL) support consideration for future languages
- High contrast for sacred text readability
- Focus states clearly visible for keyboard navigation
- Alt text for all divine imagery describing sacred significance

---

## Animation Strategy (Minimal)

**Sparingly Used**:
- Sacred entrance: Fade-up on scroll for major section headings only
- Card hover: Subtle lift with shadow intensification
- Smooth accordion expand/collapse
- Language selector smooth dropdown
- NO distracting scroll animations or parallax effects - content is sacred and should be stable

---

## Page-Specific Guidelines

**Homepage**: Comprehensive experience with hero, about Panditji (condensed bio), featured books, video highlights, Trisandhya introduction, latest articles, testimonials, social hub, contact

**Biography Page**: Full timeline, divine symbols section, prophecy mentions, scholarly achievements, family, protest history, honors

**Bhavishya Malika Puran Page**: Detailed book information, multi-language download buttons, audiobook players, purchase links, scripture excerpts

**Videos/Podcasts Page**: Filterable gallery by channel/topic, embedded players, playlist organization

**Articles Page**: Grid of article cards with featured image, excerpt, read time, category tags

**Contact Page**: Multi-channel contact options (WhatsApp, Phone, Google Meet), contact form, office information, response expectations