# Edu-Portal Frontend Style Guide

This document defines the design system and coding conventions for the Edu-Portal frontend application.

---

## 🎨 Design Tokens

### Colors

```css
/* Primary - Magenta/Fuchsia gradient (OKLCH color space) */
--primary: oklch(.627 .265 303.9);
--primary-light: oklch(.667 .295 322.15);
--primary-dark: oklch(.606 .25 292.717);
--primary-gradient: linear-gradient(to right in oklab, oklch(.606 .25 292.717) 0%, oklch(.627 .265 303.9) 50%, oklch(.667 .295 322.15) 100%);

/* Secondary */
--secondary: #8b5cf6;

/* Accents */
--accent-orange: #fb923c;
--accent-yellow: #fbbf24;

/* Backgrounds */
--bg-light: #f8fafc;
--card-bg: rgba(255, 255, 255, 0.95);

/* Text */
--text-primary: #1e293b;
--text-secondary: #64748b;
--text-muted: #94a3b8;

/* Borders */
--border-light: #e2e8f0;
```

### Typography

- **Font Family**: `'Be Vietnam Pro'` (Vietnamese-optimized)
- **Fallback**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`

| Element | Size | Weight |
|---------|------|--------|
| Page Title (h1) | 1.75rem | 700 |
| Card Title (h2) | 0.875rem | 500 |
| Body Text | 0.9375rem | 400 |
| Labels | 0.875rem | 500 |
| Small/Descriptions | 0.8rem | 400 |
| Footer | 0.875rem | 400 |

### Spacing

Use consistent spacing multiples:
- `0.25rem` (4px) - micro spacing
- `0.5rem` (8px) - tight
- `0.75rem` (12px) - compact
- `1rem` (16px) - default
- `1.25rem` (20px) - comfortable
- `1.5rem` (24px) - relaxed
- `2rem` (32px) - section spacing

### Border Radius

```css
--radius-sm: 8px;   /* Buttons, small elements */
--radius-md: 12px;  /* Inputs, form groups */
--radius-lg: 16px;  /* Cards sections */
--radius-xl: 24px;  /* Main cards, containers */
```

### Shadows

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
```

---

## 🧩 Component Patterns

### Cards

```css
.card {
  background: var(--card-bg);
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  box-shadow: var(--shadow-xl);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.8);
}
```

### Buttons

**Primary Button (Gradient)**
```css
.btn-primary {
  background: var(--primary-gradient);
  border: none;
  border-radius: var(--radius-md);
  padding: 1rem 1.5rem;
  color: white;
  font-weight: 600;
  box-shadow: 0 4px 20px oklch(.627 .265 303.9 / 0.4);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px oklch(.627 .265 303.9 / 0.5);
}
```

**Secondary/Ghost Button**
```css
.btn-ghost {
  background: transparent;
  border: 2px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 1rem 1.5rem;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  border-color: var(--primary-light);
  color: var(--primary);
}
```

### Form Inputs

```css
.input-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  background: #f8fafc;
  border: 2px solid var(--border-light);
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.input-wrapper:focus-within {
  border-color: var(--primary);
  background: white;
  box-shadow: 0 0 0 4px oklch(.627 .265 303.9 / 0.1);
}
```

### Selection Items (Active State)

```css
.selectable-item {
  border: 2px solid var(--border-light);
  background: white;
  transition: all 0.3s ease;
}

.selectable-item.active {
  background: var(--primary-gradient);
  border-color: transparent;
  color: white;
  box-shadow: 0 4px 20px oklch(.627 .265 303.9 / 0.4);
}
```

---

## 🎭 Animations

### Standard Transitions
- Duration: `0.3s` for most interactions
- Easing: `ease` or `ease-out`

### Page Entry Animations

```css
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### Background Blob Animation

```css
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -20px) scale(1.05); }
  50% { transform: translate(-10px, 20px) scale(0.95); }
  75% { transform: translate(-20px, -10px) scale(1.02); }
}
```

---

## 🖼️ Background Patterns

### Gradient Background with Blobs

Use decorative blurred circles (blobs) for visual interest:

```css
.page-background {
  background: linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fef3c7 100%);
}

.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
  pointer-events: none;
}
```

**Blob Colors:**
- Blue: `linear-gradient(135deg, #93c5fd, #a5b4fc)`
- Pink: `linear-gradient(135deg, #f0abfc, #e879f9)`
- Purple: `linear-gradient(135deg, #c4b5fd, #a78bfa)`
- Yellow: `linear-gradient(135deg, #fcd34d, #fbbf24)` (lower opacity)

---

## 📁 File Structure

```
src/
├── pages/           # Page components
├── components/      # Reusable UI components
│   ├── ui/          # Basic UI elements (Button, Input, Card)
│   └── layout/      # Layout components (Header, Sidebar)
├── services/        # API services
├── stores/          # Zustand stores
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
└── types/           # TypeScript type definitions
```

---

## 📝 Coding Conventions

### TypeScript

- Use double quotes for strings: `"string"`
- Use interfaces for object types
- Export types alongside components when related

### Component Structure

```tsx
// 1. Imports
import { useState } from "react";
import { useAuthStore } from "../stores/useAuthStore";

// 2. Types/Interfaces
interface ComponentProps {
  title: string;
}

// 3. Component
export default function ComponentName({ title }: ComponentProps) {
  // Hooks first
  const [state, setState] = useState("");
  const { user } = useAuthStore();

  // Handlers
  const handleAction = () => {};

  // Render
  return <div>{title}</div>;
}
```

### State Management (Zustand)

```tsx
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StoreState {
  data: DataType | null;
  setData: (data: DataType) => void;
  clear: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      data: null,
      setData: (data) => set({ data }),
      clear: () => set({ data: null })
    }),
    { name: "store-key" }
  )
);
```

---

## 🎯 Icons

Use Heroicons (solid variant) for consistency:
- Size in cards/buttons: `w-6 h-6` (24px)
- Size in inputs: `w-5 h-5` (20px)
- Size in large displays: `w-10 h-10` (40px)

---

## 📱 Responsive Breakpoints

```css
/* Mobile-first approach */
@media (max-width: 768px) {
  /* Tablet and below */
}

@media (max-width: 480px) {
  /* Mobile only */
}
```

---

## ✅ Checklist for New Pages

1. [ ] Use page background with gradient and blobs
2. [ ] Wrap content in cards with `backdrop-filter`
3. [ ] Apply entry animations (`fadeInUp`, `fadeInDown`)
4. [ ] Use gradient buttons for primary actions
5. [ ] Include proper focus states on inputs
6. [ ] Test responsive layout
7. [ ] Use Zustand for global state
8. [ ] Follow Vietnamese text conventions (proper diacritics)

