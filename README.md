# Design System Showcase Template

A Vite + React + Tailwind CSS v4 + shadcn/ui + motion template for showcasing design systems. Used by the `design-system` Claude Code plugin.

## Quick Start

```bash
npm install
npm run dev
```

## Structure

```
src/
├── themes/            # Theme files (CSS custom property overrides per brand)
│   └── default.css    # shadcn neutral default (:root + .dark)
├── globals.css        # Tailwind imports, @theme inline bridge, @layer base
├── components/
│   ├── ui/            # shadcn/ui components (50+ full set)
│   ├── layout/        # AppShell, Header, Sidebar, PageTransition
│   ├── foundations/   # ColorPalette, TypographyScale, SpacingScale, ComponentGallery
│   └── home/          # Interactive landing page
├── pages/             # Route pages (Home, Colors, Typography, Spacing, Components)
├── hooks/             # use-brand-theme (brand switching), use-mobile (responsive)
└── lib/               # Utilities (cn helper)
```

## Adding a Theme

1. Create `src/themes/[brand].css` following the pattern:

```css
.theme-[brand] .theme-container,
.theme-[brand] [data-radix-popper-content-wrapper] {
  --primary: oklch(...);
  --background: oklch(...);
  /* ... all semantic variables ... */
}

:is(.theme-[brand] .theme-container,
    .theme-[brand] [data-radix-popper-content-wrapper]):is(.dark *) {
  --primary: oklch(...);
  /* ... dark mode overrides ... */
}
```

2. Add `@import "./themes/[brand].css";` to `src/globals.css`
3. The theme switcher in the header will auto-detect the new theme

## Routes

| Route | Page |
|---|---|
| `/` | Interactive home with live preview |
| `/foundations/colors` | Semantic color token palette |
| `/foundations/typography` | Type scale and font families |
| `/foundations/spacing` | Spacing tokens and border radius |
| `/foundations/components` | shadcn/ui component gallery |
| `/templates/*` | Agent-added template pages |

## Tech Stack

Vite, React 19, Tailwind CSS v4, shadcn/ui, motion, React Router, next-themes, Lucide React
