# Design Guidelines: Plateforme de Formations en Ligne

## Design Approach

**Selected Framework:** Reference-Based Approach  
**Primary Inspiration:** Modern educational platforms (Udemy, Coursera) combined with premium SaaS aesthetics (Stripe, Linear)  
**Design Philosophy:** Professional credibility meets approachable learning—establish trust through clean design while maintaining warmth and accessibility for French-speaking learners.

---

## Typography System

**Font Families:**
- **Primary (Headings):** Inter or Outfit (Google Fonts) - Bold, modern, excellent French character support
- **Secondary (Body):** Inter or DM Sans - Highly readable for course descriptions and long-form content
- **Accent (CTAs/Labels):** Same as Primary for consistency

**Type Scale:**
- Hero Headlines: text-5xl lg:text-7xl font-bold
- Section Headers: text-3xl lg:text-5xl font-bold
- Subsections: text-2xl lg:text-3xl font-semibold
- Card Titles: text-xl font-semibold
- Body Text: text-base lg:text-lg leading-relaxed
- Small Text (prices, labels): text-sm font-medium
- Micro Text (footer): text-xs

**Special Considerations:**
- Ensure proper French typography (guillemets « », accents éèà)
- Maintain excellent line-height (leading-relaxed) for educational content readability

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32

**Container Strategy:**
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6 lg:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy content: max-w-4xl mx-auto

**Vertical Rhythm:**
- Section padding: py-16 lg:py-24 (desktop), py-12 (mobile)
- Component spacing: space-y-8 lg:space-y-12 between major elements
- Card grids: gap-6 lg:gap-8

**Grid Patterns:**
- Course cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature highlights: grid-cols-1 lg:grid-cols-2
- Testimonials: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- FAQ: single column max-w-3xl for readability

---

## Page-Specific Layouts

### Homepage Hero Section
- **Height:** min-h-[600px] lg:min-h-[700px] - generous but not full viewport
- **Layout:** Two-column on desktop (60/40 split) - Left: headline + description + dual CTAs, Right: Hero image or illustration
- **Image Treatment:** Floating course preview mockups or abstract geometric shapes representing coding/learning
- **CTA Structure:** Primary button ("Voir les formations") + Secondary outline button ("Me contacter")
- **Trust Indicator:** Subtle text below CTAs: "8 formations • Accès à vie • Support réactif"

### Course Catalog Section (Homepage Preview)
- Display 6 featured courses in 3-column grid
- Card structure: Image (16:9 aspect ratio), Category tag, Title, Price, "Voir détails" button
- Implement subtle hover lift effect (translate-y-2)
- "Voir toutes les formations" button centered below grid

### Testimonials Section
- Three-column grid on desktop, single column mobile
- Card design: Large quote icon, testimonial text, author name + small avatar placeholder, star rating
- Alternate card heights slightly for visual interest (stagger by 4-8 units)

### FAQ Section  
- Accordion pattern with expand/collapse icons
- Each item: Question in semibold, expandable answer in regular weight
- Generous padding (p-6) for touch-friendly interaction
- max-w-3xl container for optimal readability

### Contact/Services Hybrid Section
- Split layout: Left side - "Services de développement" with icon grid (Site web, App mobile, E-commerce), Right side - Quick contact form
- Icon grid: 2x2 on mobile, horizontal row on desktop
- Form: Name, Email, Message (textarea), Submit button

### About Preview Section
- Horizontal card on desktop: Image left (40%), content right (60%)
- Include: Headshot placeholder, 2-3 paragraphs, "En savoir plus" link
- Background treatment: subtle gradient or pattern

### Footer
- Three-column layout: Links (Formations, À propos, Contact), Legal (Mentions légales, Confidentialité), Social + Newsletter
- Compact but complete: py-12 total height
- Bottom bar with copyright centered

---

## Full Pages

### Page Formations (Complete Catalog)
- Sticky filter bar at top: Category pills with active state indication
- Course grid: same 3-column pattern as homepage
- Pagination or infinite scroll UI at bottom
- Sidebar on desktop (optional): Price range, Sort options

### Page Détails Formation
- **Hero Banner:** Full-width course image with overlay containing title + price + primary CTA
- **Layout:** Wide single column (max-w-5xl)
- **Sections in order:**
  1. Course overview card (Description, Durée, Niveau)
  2. Content modules list (accordion or expandable sections)
  3. Preview images gallery (2-3 columns)
  4. Sticky purchase section (sidebar on desktop, fixed bottom bar mobile)
  5. "Formations similaires" - 3-card horizontal scroll

### Page À propos
- Hero section with mission statement
- Timeline or milestone cards (journey as developer/instructor)
- Skills/expertise grid (2-column on desktop)
- Embedded testimonials section
- CTA section for custom development services

### Page Contact
- Centered form (max-w-2xl)
- Above form: Intro text + direct contact buttons (WhatsApp, Email as icon buttons)
- Form fields with generous padding (p-4)
- Success/error states with clear messaging

### Admin Dashboard
- Sidebar navigation (fixed left, 240px width)
- Main content area: Stats cards in 4-column grid at top
- Tables with action buttons for course management
- Modal patterns for add/edit forms
- Data visualization: Simple bar charts for sales/revenue

---

## Component Library

### Buttons
- **Primary:** px-8 py-3.5 rounded-lg font-semibold text-base
- **Secondary:** Border-only variant, same padding
- **Icon Buttons:** p-3 rounded-lg with single icon
- **Hover States:** Subtle scale (scale-105) + opacity change

### Cards
- **Course Card:** rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition
- **Content:** p-6 spacing, image aspect-[16/9]
- **Testimonial Card:** p-8 rounded-2xl with generous internal spacing

### Forms
- **Input Fields:** px-4 py-3 rounded-lg border-2 focus:border-primary focus:ring-4 focus:ring-primary/10
- **Labels:** text-sm font-medium mb-2
- **Field Spacing:** space-y-6 between fields

### Navigation
- **Desktop:** Horizontal menu with logo left, links center, CTA button right
- **Mobile:** Hamburger menu with slide-in drawer
- **Sticky:** Fixed position after scroll past hero

### Badges/Tags
- **Category Tags:** px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide
- **Price Tags:** text-2xl font-bold
- **Status Indicators:** Small dot + text combination

### Modals/Overlays
- Center-screen with backdrop blur
- max-w-2xl width, p-8 padding
- Close button top-right
- Smooth fade + scale animation

---

## Images

**Required Images:**

1. **Homepage Hero:** Modern developer workspace or abstract coding illustration (1200x800px)
2. **Course Thumbnails:** 8 unique course preview images showing relevant tech/tools (800x450px each)
3. **About Section:** Professional headshot of instructor (400x400px)
4. **Testimonial Avatars:** 3-6 student photos or abstract avatars (80x80px each)
5. **Course Detail Pages:** 2-3 screenshots/mockups per course showing content examples
6. **Service Section:** Icon illustrations for Web, Mobile, E-commerce services

**Image Treatment:**
- Rounded corners (rounded-xl or rounded-2xl)
- Subtle shadow on hover for interactive elements
- Lazy loading for performance
- Aspect ratio containers to prevent layout shift

---

## Animations & Interactions

**Use Sparingly - Only Where They Add Value:**

- **Scroll Animations:** Fade-in on section entry (subtle, fast)
- **Hover Effects:** Course cards lift slightly (2-4px translate)
- **Navigation:** Smooth collapse/expand for mobile menu
- **Form Feedback:** Input focus states, success/error messages
- **Loading States:** Skeleton screens for course grid

**Avoid:** Excessive parallax, continuous animations, distracting micro-interactions

---

## Accessibility Standards

- Minimum contrast ratio 4.5:1 for all text
- Focus indicators visible on all interactive elements (ring-2 ring-offset-2)
- ARIA labels for icon-only buttons
- Keyboard navigation support throughout
- Form error messages linked to inputs
- Alt text for all images (French descriptions)

---

## Mobile-First Considerations

- Touch targets minimum 44x44px
- Bottom navigation consideration for mobile (sticky CTA bar)
- Simplified grids (1-2 columns max on mobile)
- Hamburger menu with full-screen overlay
- Generous tap spacing (min 8px between interactive elements)
- Font sizes scale appropriately (base 16px minimum)

---

This design system creates a professional, trustworthy platform that positions the instructor as an authority while remaining approachable for learners. The generous use of whitespace, clear hierarchy, and strategic visual elements build confidence in the educational product quality.