# WastedBucks Design Guidelines

## Design Approach: Corporate Brutalism (User-Specified Aesthetic)

A bold, aggressive, shame-based design that embraces maximalist brutalism with high contrast and unapologetic visual hierarchy.

## Core Visual Identity

**Color Palette:**
- Primary Background: Neon yellow (#FFFF00) or electric lime green (#00FF00)
- Borders & Typography: Pure black (#000000)
- Accents: White (#FFFFFF) for contrast areas
- Warning/Disclaimer: Black backgrounds with yellow/white text for emphasis

**Border System:**
- Universal border weight: 4px solid black on ALL components
- Apply to: Cards, buttons, forms, sections, images, containers
- No rounded corners - sharp, aggressive edges throughout

**Typography:**
- Font Family: Bold sans-serif (Inter Black, Helvetica Neue Bold, or Arial Black)
- Giant Headline: 72px-96px font-size, all caps, black, extra bold weight
- Subheadline: 24px-32px, medium weight
- Body: 16px-18px, regular weight
- Button Text: 18px-20px, bold, all caps
- All text high-contrast: black on yellow/green, or white on black

## Layout System

**Spacing Units:** Tailwind units of 4, 8, 12, 16, 24 (p-4, p-8, m-12, gap-16, py-24)

**Container Strategy:**
- Full-width sections with aggressive black borders separating each
- Max-width content: max-w-6xl for readability
- Generous padding: py-16 to py-24 for sections

## Component Specifications

### Hero Section
- Full viewport height NOT required - natural height based on content
- Giant headline: "GIMME A DOLLAR" - centered, 96px, black, bold
- Subheader: "You get nothing but a 10-second 'Thank You' animation. It's objectively a waste of money." - 28px
- Prominent disclaimer box with black background, yellow text, 4px border
- Primary CTA button: Large, black border, yellow fill, black text, all caps

### Payment Form ("The Waste Portal")
- Single-column centered form, max-w-2xl
- All fields optional with dynamic placeholder text rotating through shame-based examples
- Input fields: White background, 4px black border, bold labels
- Placeholders: "I have more money than sense", "Testing if my card still works", etc.
- Large "WASTE $1.00" button at bottom - yellow with black border and text

### Live Stats Dashboard
Three distinct sections with 4px black borders:

1. **Wall of Shame:** Scrolling feed showing "Anonymous" or name + reason, alternating black/white row backgrounds
2. **National Leaderboard:** Table format, country flags + dollar amounts, sorted descending
3. **Live Counter:** Massive number display "$X,XXX SUCCESSFULLY WASTED" - centered, bold

### Thank You Animation Page
- Black background for theatrical effect
- Centered 10-second CSS animation (dancing dollar bills, confetti explosion, or "CERTIFIED WASTER" badge reveal)
- Disclaimer text at bottom: white text on black, 4px yellow border around text block
- Auto-redirect countdown visible

### Legal/Terms Page
- Black background with yellow/white text for maximum readability
- Section headers in yellow, all caps, bold
- Body text in white
- Highlighted clauses in yellow boxes with black borders
- Aggressive, clear language matching the satirical tone

## Images
No hero images needed - typography and bold colors carry the visual impact. If images are used for animations (dancing taco, dollar bills), they should have 4px black borders and high-contrast treatment.

## Navigation
- Sticky top bar, black background, yellow border-bottom 4px
- Logo: "WASTEDBUCKS" in bold caps
- Links: White text, yellow hover underline
- Mobile: Hamburger menu, same brutal treatment

## Buttons
- All buttons: 4px black border, yellow background, black text, bold, all caps
- Hover: Invert to black background, yellow text
- Padding: px-8 py-4 for prominence
- No rounded corners, no shadows

## Footer
- Black background, yellow text
- 4px yellow border-top
- Legal links, disclaimer, satirical tagline
- Multi-column on desktop (3 cols), stack on mobile