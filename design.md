---
name: Artisanal Warmth
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#4d4541'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#7f7570'
  outline-variant: '#d1c4be'
  surface-tint: '#655d59'
  primary: '#140f0d'
  on-primary: '#ffffff'
  primary-container: '#2a2421'
  on-primary-container: '#948a86'
  inverse-primary: '#cfc4bf'
  secondary: '#566342'
  on-secondary: '#ffffff'
  secondary-container: '#d7e5bb'
  on-secondary-container: '#5a6745'
  tertiary: '#1d0d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#3a1f00'
  on-tertiary-container: '#b18456'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ece0db'
  primary-fixed-dim: '#cfc4bf'
  on-primary-fixed: '#201a18'
  on-primary-fixed-variant: '#4d4542'
  secondary-fixed: '#dae8be'
  secondary-fixed-dim: '#becca3'
  on-secondary-fixed: '#141f05'
  on-secondary-fixed-variant: '#3f4b2c'
  tertiary-fixed: '#ffdcbd'
  tertiary-fixed-dim: '#f0bd8b'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#623f18'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-xl:
    fontFamily: Libre Caslon Text
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is rooted in **Warm Minimalism** with a high-end **Editorial** lens. It targets a discerning audience that values craft, patience, and quality over mass production. The UI aims to evoke the sensory experience of an artisan bakery: the smell of fresh flour, the texture of sourdough, and the quiet ritual of a morning pastry.

The aesthetic balance relies on generous whitespace (reminiscent of a luxury cookbook), sophisticated typography pairings, and a soft, tactile interface. It avoids the coldness of traditional tech minimalism by using organic tones and subtle depth, creating an environment that feels curated rather than manufactured.

## Colors

The palette is anchored by a warm, paper-like background (`#FDFBF7`) that reduces eye strain and provides a premium "uncoated" feel. 

- **Text & Contrast:** Deep Espresso (`#2A2421`) is used for all primary text and structural lines to maintain legibility while feeling softer than pure black.
- **Accents:** Muted pastels are used sparingly for functional signaling and categorization. Sage (`#A3B18A`) represents freshness/savory, Dusty Rose (`#E2B4B4`) for sweetness/seasonal items, and Butter Yellow (`#F2E9C4`) for highlighted promotions.
- **Functional States:** Use reduced opacities of the Primary color for disabled states and subtle dividers.

## Typography

The typography system uses a classic "high-low" pairing. **Libre Caslon Text** provides an authoritative, editorial voice for storytelling and product titles. Its slightly traditional proportions suggest heritage and craft.

**DM Sans** serves as the functional workhorse. It is a low-contrast, geometric sans-serif that remains legible even at small sizes for ingredients, shipping details, and UI controls. 

For information hierarchy:
- Use `display-xl` for hero sections and brand statements.
- Use `label-caps` for small meta-information like "SKU" or "Weight".
- Maintain generous line heights to ensure a relaxed, airy reading experience.

## Layout & Spacing

The layout philosophy follows a **fixed grid** approach on desktop to maintain the "editorial magazine" look, while fluidly adapting to smaller viewports. 

- **Desktop:** 12-column grid with a maximum width of 1280px. Large margins (`64px`) ensure content feels centered and precious.
- **Mobile:** 4-column grid with `20px` margins. 
- **Vertical Rhythm:** Spacing is strictly based on 8px increments. Use `stack-lg` (48px) between major sections to emphasize the minimalist aesthetic and allow the product photography to breathe.

## Elevation & Depth

This design system avoids heavy shadows and high-contrast elevations. Depth is communicated through:

- **Tonal Layering:** Most cards and containers sit flat on the background, defined by subtle 1px borders in a low-contrast tint of the Primary color (10% opacity).
- **Soft Ambient Shadows:** For interactive elements like product cards or modals, use an extremely diffused, "whisper" shadow: `0 8px 24px rgba(42, 36, 33, 0.04)`. The shadow should feel like the object is barely hovering above a surface.
- **Active State:** On click or hover, elements may slightly "sink" by reducing the shadow spread, simulating a soft tactile press.

## Shapes

The shape language is "Rounded" to reflect the organic nature of bread and dough. While the overall layout is structured and grid-based, individual elements use soft radii to feel approachable.

- **Standard Elements:** Buttons and input fields use the `0.5rem` base radius.
- **Specific Components:** Tags and chips use a "Pill-shaped" `100px` radius for high contrast against the rectangular product grid.
- **Swatches:** Color and flavor selectors are perfectly circular to emphasize the "artisan studio" feel.

## Components

### Buttons
Primary buttons are solid Espresso (`#2A2421`) with Oat text, using the `button` typography. Secondary buttons use a 1px Espresso outline with no fill. All buttons should have a subtle 200ms transition on hover.

### Cards
Product cards should have no background (transparent) to blend into the Oat surface. Use the soft ambient shadow only on hover. Product imagery should be high-resolution, featuring natural lighting and crumb-shot details.

### Chips & Tags
Used for dietary labels (e.g., "Gluten-Free," "Vegan"). These are pill-shaped with a light tint of the accent colors (Sage or Rose) and dark text.

### Segmented Controls
Used for switching between "Pickup" and "Delivery." The container has a subtle `#F0EDE8` fill, with the active segment appearing as a white, softly shadowed pill that "slides" between options.

### Input Fields
Minimalist 1px bottom-border only for a clean, editorial look, or a fully enclosed field with `roundedness: 2` and a very light cream background.

### Circular Swatches
Used for "Flavor Profiles" or "Toppings." Each swatch is a perfect circle with a subtle 1px inner stroke to ensure light colors (like Butter) don't bleed into the background.