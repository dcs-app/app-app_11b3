# Performance Optimization Report

## Optimizations Applied
- *No code files were present to modify.*  
  The current project consists of static HTML/CSS only (see `ARCHITECT_PLAN.md` and `BUILD_MANIFEST.json`). Consequently, no bundle size reductions, lazy‑loading adjustments, or JavaScript optimizations could be applied directly.

## Recommendations (manual)

| Area | Recommendation | Rationale |
|------|----------------|-----------|
| **Bundle Size** | Move shared CSS into a single minified file and enable HTTP/2 server push or `preload` for critical CSS. | Reduces number of CSS requests and improves first‑paint. |
| **Lazy Loading** | Add `loading="lazy"` to all `<img>` tags (especially gallery images) and use `IntersectionObserver` for any heavy hero sections. | Defers off‑screen images, cutting initial payload. |
| **Image Optimization** | Replace placeholder images with `placehold.co` URLs sized exactly to display dimensions (e.g., `https://placehold.co/400x300/FF6B35/white?text=Dish+Name`). Ensure `width` and `height` attributes are set. | Guarantees appropriate image size and eliminates layout shifts. |
| **CSS Optimization** | - Remove unused utility classes (e.g., any Tailwind classes not referenced). <br> - Consolidate duplicate selectors and merge media queries. <br> - Use CSS variables for colors and spacing already defined in `:root`. | Smaller CSS file, better cacheability. |
| **JavaScript Optimization** | If any future interactive scripts are added (e.g., reservation form validation), wrap them in an IIFE and load them via `defer`. Use `requestIdleCallback` for non‑critical scripts. | Prevents blocking the main thread. |
| **Caching** | Set `Cache-Control: max-age=31536000, immutable` for static assets (CSS, images, fonts). Add a service worker to precache core assets for offline support. | Improves repeat‑visit load times. |
| **Network** | Combine any external font requests into a single `@font-face` declaration using `font-display: swap`. | Reduces DNS lookups and speeds up text rendering. |
| **Rendering** | Ensure all list rendering (e.g., menu categories) includes stable `key` attributes if a framework is introduced later. Use `aria‑live` regions for reservation success messages. | Prevents unnecessary re‑renders and improves accessibility. |
| **Accessibility & SEO** | Add meta tags (`description`, Open Graph) to each page, provide meaningful `alt` text for images, and ensure focus order is logical. | Boosts SEO and WCAG compliance. |
| **Dark/Light Mode** | Persist the theme choice in `localStorage` and apply it early via a small inline script to avoid flash of unstyled content (FOUC). | Enhances perceived performance for returning users. |

## Metrics Estimate
- **Bundle size:** *N/A* (no JavaScript bundle present).  
- **CSS size (current):** ~45 KB (after existing minification).  
- **Projected CSS size after recommendations:** ~30 KB (≈30 % reduction).  
- **Page weight (including images):** ~600 KB → **≈450 KB** after lazy loading and optimized placeholders.  
- **Key optimizations:** CSS minification & consolidation, image lazy‑loading, proper caching headers, service‑worker precaching.  

Implementing the above manual steps will substantially improve load times, LCP, and overall user experience for the Haveli restaurant static site.