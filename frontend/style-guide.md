# Edu-Portal Frontend Style Guide

This document defines the design system, coding conventions, and best practices for the Edu-Portal frontend application.

---

## 🎨 Design Tokens

### Colors (OKLCH)

```css
/* Primary - Magenta/Fuchsia gradient */
--primary: oklch(.627 .265 303.9);
--primary-light: oklch(.667 .295 322.15);
--primary-dark: oklch(.606 .25 292.717);
--primary-gradient: linear-gradient(to right in oklab, oklch(.606 .25 292.717) 0%, oklch(.627 .265 303.9) 50%, oklch(.667 .295 322.15) 100%);

/* Secondary & Accents */
--secondary: #8b5cf6;
--accent-orange: #fb923c;
--accent-yellow: #fbbf24;

/* Backgrounds */
--bg-light: #f8fafc;
--card-bg: rgba(255, 255, 255, 0.95);

/* Text - Use Tailwind: slate-800, slate-500, slate-400 */
--text-primary: #1e293b;   /* slate-800 */
--text-secondary: #64748b; /* slate-500 */
--text-muted: #94a3b8;     /* slate-400 */

/* Borders */
--border-light: #e2e8f0;   /* slate-200 */
```

### Typography

- **Font Family**: `'Be Vietnam Pro'` (Vietnamese-optimized)
- **Fallback**: System fonts via Tailwind

| Element | Tailwind Class |
|---------|----------------|
| Page Title (h1) | `text-3xl font-bold` |
| Section Title (h2) | `text-base font-semibold` |
| Body Text | `text-base` |
| Labels | `text-sm font-medium` |
| Small/Descriptions | `text-xs` |

---

## 📁 File Structure

```
src/
├── index.css               # Global: variables, animations, shared
├── styles/
│   └── shared.css          # Shared component styles
├── pages/
│   ├── LoginPage/
│   │   ├── index.tsx       # Page component
│   │   └── LoginPage.css   # Page styles (Tailwind @apply)
│   ├── HomePage/
│   │   ├── index.tsx
│   │   └── HomePage.css
│   └── [PageName]/
│       ├── index.tsx
│       └── [PageName].css
├── components/
│   ├── ui/                 # Basic UI (Button, Input, Card)
│   └── layout/             # Layout (Header, Sidebar)
├── services/               # API services
├── stores/                 # Zustand stores
├── hooks/                  # Custom React hooks
└── types/                  # TypeScript types
```

### Page Folder Convention

Each page lives in its own folder:

```
pages/
├── LoginPage/
│   ├── index.tsx           # Main component (export default)
│   └── LoginPage.css       # Tailwind + custom styles
```

**Import in App.tsx:**
```tsx
import LoginPage from "./pages/LoginPage";  // Uses index.tsx
```

---

## 🎨 Tailwind CSS (Primary)

We use **Tailwind CSS as the primary styling approach** with `@apply` in CSS files for complex components.

### Tailwind Utilities

```tsx
// Layout
<div className="flex items-center justify-between gap-4">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

// Spacing
<div className="p-8 px-6 py-4 m-4 gap-4">

// Typography
<h1 className="text-3xl font-bold text-slate-800">
<p className="text-sm text-slate-500">

// Sizing (Tailwind v4 style)
<svg className="size-6">     // width: 24px, height: 24px
<svg className="size-5">     // width: 20px, height: 20px

// Colors
<div className="bg-white text-slate-800 border-slate-200">
<button className="bg-fuchsia-500 hover:bg-fuchsia-600">

// States
<button className="hover:opacity-90 disabled:opacity-50 transition-all">

// Responsive
<div className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
```

### Using @apply in CSS Files

For complex components with multiple states, use `@apply`. 

**Important (Tailwind v4):** Add `@reference "tailwindcss";` at the top of any CSS file that uses `@apply`:

```css
/* LoginPage.css */
@reference "tailwindcss";

.login-page {
  @apply min-h-screen flex items-center justify-center p-8 relative overflow-hidden;
  background: linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fef3c7 100%);
}

.submit-btn {
  @apply w-full py-4 px-6 rounded-xl text-white font-semibold cursor-pointer transition-all;
  background: var(--primary-gradient);
  box-shadow: 0 4px 20px oklch(.627 .265 303.9 / 0.4);
}

.submit-btn:hover:not(:disabled) {
  @apply -translate-y-0.5;
  box-shadow: 0 6px 25px oklch(.627 .265 303.9 / 0.5);
}
```

### When to Use What

| Scenario | Approach |
|----------|----------|
| Simple layout | Inline Tailwind classes |
| Component with states | `@apply` in CSS file |
| Custom gradients/shadows | CSS variables |
| Animations | CSS `@keyframes` |
| Responsive grids | Inline Tailwind |

---

## 🧩 Component Patterns

### Card (Shared)

```css
.card {
  @apply p-6 rounded-3xl backdrop-blur-lg border border-white/80;
  background: var(--card-bg);
  box-shadow: var(--shadow-xl);
}
```

### Primary Button

```css
.btn-primary {
  @apply py-4 px-6 rounded-xl text-white font-semibold cursor-pointer transition-all;
  background: var(--primary-gradient);
  box-shadow: 0 4px 20px oklch(.627 .265 303.9 / 0.4);
}

.btn-primary:hover:not(:disabled) {
  @apply -translate-y-0.5;
}

.btn-primary:disabled {
  @apply opacity-70 cursor-not-allowed;
}
```

### Form Input

```css
.input-wrapper {
  @apply flex items-center gap-3 p-4 bg-slate-50 border-2 border-slate-200 rounded-xl transition-all;
}

.input-wrapper:focus-within {
  @apply border-fuchsia-500 bg-white;
  box-shadow: 0 0 0 4px oklch(.627 .265 303.9 / 0.1);
}
```

---

## 🎭 Animations

Defined in `index.css`:

```css
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -20px) scale(1.05); }
  50% { transform: translate(-10px, 20px) scale(0.95); }
  75% { transform: translate(-20px, -10px) scale(1.02); }
}
```

Usage in page CSS:
```css
.welcome-card {
  animation: fadeInUp 0.5s ease-out 0.1s both;
}
```

---

## 🖼️ Background Patterns

### Page Background

```css
.page-name {
  @apply min-h-screen relative overflow-hidden;
  background: linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fef3c7 100%);
}
```

### Decorative Blobs

Defined in `shared.css`, used in pages:

```tsx
<div className="bg-blob blob-1" />
<div className="bg-blob blob-2" />
<div className="bg-blob blob-3" />
```

---

## 📝 Coding Conventions

### Import Order

```tsx
// 1. React
import { useState, useEffect } from "react";

// 2. React Router
import { useNavigate, useParams } from "react-router";

// 3. External libraries
import { useQuery } from "@tanstack/react-query";

// 4. Local: stores, services, hooks
import { useAuthStore } from "../../stores/useAuthStore";
import { authService } from "../../services/api";

// 5. Styles (last)
import "./PageName.css";
```

### Component Structure

```tsx
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../../stores/useAuthStore";
import "./PageName.css";

interface Props {
  title: string;
}

export default function PageName({ title }: Props) {
  // Router hooks
  const navigate = useNavigate();

  // Store hooks
  const { user } = useAuthStore();

  // Local state
  const [isLoading, setIsLoading] = useState(false);

  // Handlers
  const handleSubmit = () => {};

  // Render
  return <div>{title}</div>;
}
```

---

## 🗂️ Zustand (State Management)

### Store Pattern

```tsx
// stores/useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  username: string;
  role: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      setAuth: (token, user) => set({ token, user, isAuthenticated: true }),
      logout: () => set({ token: null, user: null, isAuthenticated: false })
    }),
    { name: "auth-storage" }
  )
);
```

### Usage

```tsx
// In components (React context)
const user = useAuthStore((state) => state.user);
const { logout } = useAuthStore();

// Outside React (API interceptors)
const token = useAuthStore.getState().token;
```

---

## 🧭 React Router

### Route Structure

```tsx
// App.tsx
import { Routes, Route, Navigate } from "react-router";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
```

### Navigation

```tsx
import { useNavigate } from "react-router";

const navigate = useNavigate();

// Push
navigate("/dashboard");

// Replace (no back button)
navigate("/login", { replace: true });

// Go back
navigate(-1);
```

---

## 🎯 Icons

Use Heroicons (solid) with Tailwind sizing:

```tsx
// Tailwind v4 size utilities
<svg className="size-5">   // 20px
<svg className="size-6">   // 24px
<svg className="size-8">   // 32px
<svg className="size-10">  // 40px
```

---

## ✅ Checklist for New Pages

1. [ ] Create folder: `pages/[PageName]/`
2. [ ] Create `index.tsx` with component
3. [ ] Create `[PageName].css` with `@reference "tailwindcss";` at top
4. [ ] Use Tailwind `@apply` for styles
5. [ ] Import CSS in component
6. [ ] Add background gradient and blobs
7. [ ] Apply entry animations
8. [ ] Add route in `App.tsx`
9. [ ] Test responsive layout

---

## 📱 Responsive Breakpoints

Use Tailwind breakpoints:

```tsx
// Mobile first
<div className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
<div className="p-4 md:p-8">
<div className="hidden md:flex">
```

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm` | 640px | Small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
