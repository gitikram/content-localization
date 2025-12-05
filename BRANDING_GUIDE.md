# Branding Guide - How to Change Colors and Fonts

This guide explains how to easily change colors and fonts throughout the entire application.

## 🎨 Color System

All colors are centralized in **`src/styles/globals.css`** using CSS custom properties (CSS variables). This means you can change colors in one place and they'll update everywhere.

### Current Color Scheme

- **Primary Color**: `#732CED` (Purple) - Used for buttons, links, and primary actions
- **Secondary Color**: `#AA92F2` (Light Purple) - Used for backgrounds and secondary elements
- **Background**: `#E6E1F4` (Light Lavender) - Main page background
- **Foreground**: `#000000` (Black) - Text color

### How to Change Colors

1. **Open** `src/styles/globals.css`

2. **Find the `:root` section** (around line 4) where all color variables are defined

3. **Update the HSL values** for the colors you want to change:

```css
:root {
  /* Background: Change this to your new background color */
  --background: 260 45% 92%;  /* Current: #E6E1F4 */
  
  /* Primary: Change this to your new primary color */
  --primary: 262.1 84.2% 55.1%;  /* Current: #732CED */
  
  /* Secondary: Change this to your new secondary color */
  --secondary: 255 78.7% 76.1%;  /* Current: #AA92F2 */
  
  /* Other colors... */
}
```

4. **Convert your hex color to HSL**:
   - Use an online converter: https://www.hexcolortool.com/hex-to-hsl
   - Or use this format: `H S% L%` (e.g., `260 45% 92%`)

5. **Save the file** - Changes will apply immediately in development mode

### Color Variables Reference

| Variable | Purpose | Current Value |
|----------|---------|---------------|
| `--background` | Main page background | `260 45% 92%` (#E6E1F4) |
| `--foreground` | Main text color | `0 0% 0%` (Black) |
| `--primary` | Primary buttons, links | `262.1 84.2% 55.1%` (#732CED) |
| `--secondary` | Secondary elements | `255 78.7% 76.1%` (#AA92F2) |
| `--muted` | Muted backgrounds | `260 30% 95%` |
| `--border` | Border colors | `260 30% 85%` |
| `--input` | Input field backgrounds | `260 30% 95%` |
| `--card` | Card backgrounds | `0 0% 100%` (White) |
| `--destructive` | Error/danger colors | `0 84.2% 60.2%` (Red) |

## 🔤 Font System

All fonts are centralized in **`src/app/layout.tsx`** and **`tailwind.config.ts`**.

### Current Fonts

- **Headings/Titles**: `Bricolage Grotesque` - Used for h1, h2, h3, etc.
- **Body/Buttons**: `DM Sans` - Used for body text, buttons, inputs

### How to Change Fonts

#### Option 1: Change to Another Google Font

1. **Open** `src/app/layout.tsx`

2. **Find the font imports** (around line 2-18):

```tsx
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});
```

3. **Replace with your desired fonts**:

```tsx
import { Your_Heading_Font, Your_Body_Font } from 'next/font/google';

const headingFont = Your_Heading_Font({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const bodyFont = Your_Body_Font({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});
```

4. **Update the className** in the `<html>` tag:

```tsx
<html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
```

5. **Update** `tailwind.config.ts` (around line 43-47):

```ts
fontFamily: {
  heading: ['var(--font-heading)', 'Your Heading Font', 'sans-serif'],
  body: ['var(--font-body)', 'Your Body Font', 'sans-serif'],
  sans: ['var(--font-body)', 'Your Body Font', 'sans-serif'],
},
```

#### Option 2: Use Custom Fonts (Not from Google)

1. **Add your font files** to `public/fonts/` directory

2. **Update** `src/app/layout.tsx`:

```tsx
import localFont from 'next/font/local';

const headingFont = localFont({
  src: '../public/fonts/your-heading-font.woff2',
  variable: '--font-heading',
});

const bodyFont = localFont({
  src: '../public/fonts/your-body-font.woff2',
  variable: '--font-body',
});
```

3. **Follow steps 4-5 from Option 1**

## 🎯 Quick Reference

### Files to Edit for Branding Changes

1. **Colors**: `src/styles/globals.css` (lines 4-27 for light mode, 29-51 for dark mode)
2. **Fonts**: 
   - `src/app/layout.tsx` (font imports and setup)
   - `tailwind.config.ts` (font family definitions)
3. **Component-specific backgrounds**: Individual component files (rarely needed)

### Testing Your Changes

1. **Start the dev server**: `pnpm dev`
2. **Open** http://localhost:3000
3. **Check all pages**:
   - Home page
   - Login/Register pages
   - Dashboard
   - All components

### Pro Tips

- ✅ **Always use CSS variables** - Don't hardcode colors in components
- ✅ **Test in both light and dark modes** (if dark mode is enabled)
- ✅ **Check contrast ratios** - Ensure text is readable on backgrounds
- ✅ **Use Tailwind classes** - They automatically use the CSS variables
  - `bg-primary` → Uses `--primary`
  - `text-foreground` → Uses `--foreground`
  - `font-heading` → Uses `--font-heading`

### Common Color Conversions

**Hex to HSL Converter**: https://www.hexcolortool.com/hex-to-hsl

Example:
- `#732CED` → `hsl(262.1, 84.2%, 55.1%)` → CSS: `262.1 84.2% 55.1%`
- `#AA92F2` → `hsl(255, 78.7%, 76.1%)` → CSS: `255 78.7% 76.1%`
- `#E6E1F4` → `hsl(260, 45%, 92%)` → CSS: `260 45% 92%`

## 🔄 Future-Proofing

The current setup is **fully future-proof**:

- ✅ All colors use CSS variables (change once, updates everywhere)
- ✅ All fonts use CSS variables (change once, updates everywhere)
- ✅ Tailwind config references variables (automatic updates)
- ✅ No hardcoded colors or fonts in components
- ✅ Easy to add new color tokens if needed

**You can change the entire color scheme and font family in under 5 minutes!**

