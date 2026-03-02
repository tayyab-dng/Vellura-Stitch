# Design Specifications: Premium High-End Clothing E-Commerce

## Visual Hierarchy & Aesthetic Direction
The goal is to provide a multi-million dollar, state-of-the-art brand appearance. The aesthetic must communicate exclusivity, quality, and effortless luxury.

### 1. Typography
We will utilize modern, high-end typography replacing all browser defaults.
- **Headings (H1, H2, H3):** *Outfit* or *Playfair Display* (for an editorial, high-fashion touch). Font weights should be bold or semi-bold.
- **Body & Accents:** *Inter* or *Roboto* for maximum legibility and a clean, technical contrast to the headings. Font weights should be light or regular.
- **Tracking/Spacing:** Generous letter-spacing (uppercase tracking) on subheadings and navigation items to evoke premium editorial design.

### 2. Color Palette (Sleek Dark Mode / High Contrast)
The UI will rely heavily on a sophisticated dark mode, or a stark, high-contrast black-and-white minimalist theme.
- **Primary Background:** `#0A0A0A` (Deepest Onyx) or crisp `#FFFFFF` (depending on the toggle, but leaning towards a tailored dark mode for 'premium' feel).
- **Surface/Card Backgrounds:** `#1A1A1A` with subtle glassmorphism (translucency + background blur).
- **Text & Accents:** Pure White (`#FFFFFF`) or Off-White (`#FAFAFA`) on dark backgrounds. 
- **Subtle Highlights/Gradients:** Soft, glowing gradients (e.g., `#3B82F6` to `#8B5CF6` at very low opacity) for hover states or Hero background blobs.

## Key UI Components & Animations

### 1. The Hero Section
- **Visuals:** Full-screen or large-scale, high-end photography or looping editorial video backgrounds.
- **Animations:** A subtle, slow-moving glowing gradient blob behind the main text. Text should fade-in and translate upwards (`translate-y-4` to `translate-y-0`) on initial load.
- **Call to Action (CTA):** Minimalist buttons, e.g., a white outline button that fills solid white on hover with a smooth transition (`transition-all duration-300 ease-in-out`).

### 2. Brand Logo Slider (Marquee)
- **Position:** Immediately below the Hero section.
- **Design:** An infinite scrolling marquee featuring mock logos of high-end designers, magazines (e.g., "As seen in Vogue", "GQ"), or partner brands.
- **Effect:** Grayscale logos with a slight opacity (e.g., 50%) that transition to full color/100% opacity on hover. Use custom keyframes in `tailwind.config.ts` for the infinite scroll.

### 3. Product Grid & "Why Shop With Us" Cards
- **Product Images:** Large, unobstructed product photography. 
- **Staggered Animations:** Cards should appear sequentially (staggered fade-in) as the user scrolls down the page.
- **Hover Effects (Crucial):** 
  - Image scale up (`hover:scale-105`) with a smooth, slow transition (`duration-500`).
  - A subtle drop-shadow increase on the card container.
  - Quick "Add to Cart" or "Quick View" actions sliding up from the bottom of the image on hover.

## User Flow Wiring

### 1. Landing Page (Entry)
- High-impact Hero -> Brand Marquee -> Featured/Trending Products Grid -> Editorial/Storytelling Section -> Footer.

### 2. Product Details (Consideration)
- Split screen or asymmetrical layout. Sticky product details (title, price, size selector, Add to Cart) on the right, while a masonry grid of high-res product images scrolls on the left.
- Smooth transitions when selecting sizes or colors.

### 3. Slide-out Cart (Intent)
- Instead of a separate cart page, use a sleek, glassmorphic right-side drawer (slide-in animation).
- Clear subtotal, tax estimation, and a prominent "Proceed to Checkout" button.

### 4. Checkout Flow (Conversion)
- **Step 1: Information/Shipping.** Clean form inputs with floating labels. Focus state changes form border color and adds a subtle glow.
- **Step 2: Payment.** Seamless integration interface (simulated for now) with secure icon indicators.
- **Step 3: Confirmation.** A premium success animation (e.g., a subtle checkmark draw-in) and order summary. 
- **Requirement:** The entire flow must be logically grouped and visually distraction-free (remove main navigation during checkout to focus on completion).
