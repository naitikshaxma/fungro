# Funngro Landing Pages Redesign - Production Release v1.0.0

A high-performance, accessible, and SEO-optimized double-sided marketplace interface connecting smart companies with smart teenagers. Backed by Shark Tank India, this redesign upgrades the visual identity, user experience (UX), and technical caliber to modern product design standards.

---

## 🏛️ Architecture & Folder Structure

The project follows a component-driven, feature-oriented structure with strict atomic design principles.

```
fungro/
├── public/
│   ├── robots.txt            # Search engine crawler policies
│   └── sitemap.xml           # Site layout links map
├── src/
│   ├── assets/               # Branding graphics
│   ├── components/           # Atomic UI elements (Button, Card)
│   ├── features/             # Feature-specific molecules & organisms
│   │   ├── company/          # Client logo marquee, ROI calculator sliders
│   │   ├── teen/             # Live payout feed, earnings calculator widgets
│   │   └── navigation/       # Adaptive header & footer elements
│   ├── layouts/              # Core layout frameworks
│   ├── pages/                # Main page layouts (Gateway, Company, Teen)
│   ├── utils/                # Utility helpers (cn class merge, schema tools)
│   ├── App.tsx               # Main routing configurations
│   ├── main.tsx              # StrictMode renderer mount
│   └── index.css             # Tailwind base and custom scrolls/utilities
├── tailwind.config.js        # Design System variables
├── tsconfig.json             # TypeScript configurations
├── package.json              # Runtime dependencies
└── vite.config.ts            # Production compilation settings
```

---

## 🛠️ Technology Stack

*   **Core UI Library:** React 19 (Rendering root)
*   **Compilation Tool:** Vite 8 (Fast compilation and HMR)
*   **Language:** TypeScript (Strict typing enabled)
*   **Styling Engine:** Tailwind CSS v3 (Purged, CSS variable tokens)
*   **Animation System:** Framer Motion v12 (Scroll triggers and panel animations)
*   **Navigation & Router:** React Router DOM v7 (Client-side SPA routes)
*   **SEO Meta Engine:** React Helmet Async v3 (Document head schema overrides)
*   **Icon Library:** Lucide React (Clean vector graphics)

---

## 🚀 Setup & Installation Guide

### Prerequisites
*   Node.js (v18.0.0 or higher recommended)
*   npm (v9.0.0 or higher)

### 1. Clone the repository and install dependencies
```bash
npm install
```

### 2. Available Scripts
*   **Start Local Development:**
    ```bash
    npm run dev
    ```
    Launches Vite local dev server with Hot Module Replacement (HMR).
*   **Compile Production Bundle:**
    ```bash
    npm run build
    ```
    Runs TypeScript type safety checks (`tsc -b`) and bundles CSS/JS bundles via rollup inside the `/dist` directory.
*   **Run Linter checks:**
    ```bash
    npm run lint
    ```
    Scans the repository for stylistic or logical syntax issues.

---

## 🎯 Release Specifications

### ♿ Accessibility (WCAG 2.2 AA Compliance)
*   **Focus Trap:** The mobile menu drawer uses a custom keyboard trap trapping focus within the overlay.
*   **Keyboard Controls:** Accordions and inputs support full tab selections, focus outlines (`focus-visible:ring-2`), and `Escape` key close listeners.
*   **ARIA attributes:** Form sliders utilize explicit `aria-label` labels, and select buttons map to `role="tablist"` / `role="tab"`.

### 🔍 Search Engine Optimization (SEO)
*   **Structured Data:** Aggregate review and aggregate product schemas are injected as serialized JSON-LD elements.
*   **Metadata:** Specific canonical URLs and Open Graph (OG) tags are declared inside Helmet templates for rich media share previews.

### ⚡ Performance & Core Web Vitals
*   **Layout Shift Reduction:** tab-numeric alignments (`tabular-nums`) are active on calculated numbers to prevent layout jump.
*   **Asset Processing:** Logo marquee runs with GPU hardware acceleration (`will-change: transform`) preventing main-thread rendering lag.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
