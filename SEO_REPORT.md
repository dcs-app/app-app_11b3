# SEO Report – Haveli Bistro (Restaurant / Café)

## 1. Meta Tags (to be added in `<head>` of every HTML page)

| Page | Title (≈ 50‑60 chars) | Description (150‑160 chars) |
|------|----------------------|------------------------------|
| **Home** | Haveli Bistro – Authentic Indian Cuisine in Karnal | Discover Haveli Bistro’s heritage dishes, seasonal menu & cozy ambience. Book a table online, view opening hours & explore our gallery. |
| **Menu** | Haveli Bistro Menu – Starters, Mains, Desserts & More | Browse our curated menu with price ranges, vegetarian & allergen labels. Find your perfect dish and reserve a table instantly. |
| **Reservation** | Reserve a Table at Haveli Bistro – Quick Online Booking | Secure your spot at Haveli Bistro with our fast, client‑side reservation form. Choose date, time & party size – confirmation in seconds. |
| **About** | About Haveli Bistro – Our Story & Chef’s Journey | Learn the story behind Haveli Bistro, meet our chef, and see the values that bring authentic Indian flavors to Karnal. |
| **Contact** | Contact Haveli Bistro – Phone, Email & Map | Get in touch with Haveli Bistro. Find our address, phone, email, and a map placeholder. Open daily for lunch & dinner. |

**Common tags (add to every page):**
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index,follow">
<link rel="canonical" href="https://www.havelibistro.com/[PAGE]">
```

## 2. Open Graph & Twitter Card Tags

Add the following OG tags (replace `[PAGE]` with the actual page URL) and Twitter Card tags to each page’s `<head>`:

```html
<!-- Open Graph -->
<meta property="og:site_name" content="Haveli Bistro">
<meta property="og:url" content="https://www.havelibistro.com/[PAGE]">
<meta property="og:type" content="website">
<meta property="og:title" content="[PAGE TITLE]">
<meta property="og:description" content="[PAGE DESCRIPTION]">
<meta property="og:image" content="https://placehold.co/1200x630/131921/FF9900?text=Haveli+Bistro">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@HaveliBistro">
<meta name="twitter:creator" content="@HaveliBistro">
<meta name="twitter:title" content="[PAGE TITLE]">
<meta name="twitter:description" content="[PAGE DESCRIPTION]">
<meta name="twitter:image" content="https://placehold.co/1200x630/131921/FF9900?text=Haveli+Bistro">
```

## 3. Structured Data (JSON‑LD)

### a. Organization / Restaurant (FoodEstablishment)

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Haveli Bistro",
  "url": "https://www.havelibistro.com/",
  "logo": "https://placehold.co/400x300/FF9900/white?text=Haveli+Bistro+Logo",
  "image": "https://placehold.co/1200x500/131921/FF9900?text=Haveli+Bistro+Restaurant",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Heritage Lane",
    "addressLocality": "Karnal",
    "addressRegion": "Haryana",
    "postalCode": "132001",
    "addressCountry": "IN"
  },
  "telephone": "+91-12345-67890",
  "servesCuisine": ["Indian", "North Indian"],
  "priceRange": "₹₹",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "12:00",
      "closes": "23:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "12:00",
      "closes": "22:00"
    }
  ],
  "hasMenu": "https://www.havelibistro.com/menu.html",
  "acceptsReservations": true,
  "reservationUrl": "https://www.havelibistro.com/reservation.html"
}
```

### b. WebSite with SearchAction (for the home page)

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://www.havelibistro.com/",
  "name": "Haveli Bistro",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.havelibistro.com/menu.html?search={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### c. BreadcrumbList (add to each page)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.havelibistro.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "[PAGE NAME]",
      "item": "https://www.havelibistro.com/[PAGE]"
    }
  ]
}
```

### d. Product schema for each menu item (embed in the menu page)

```json
{
  "@context": "https://schema.org",
  "@type": "MenuItem",
  "name": "Paneer Butter Masala",
  "description": "Creamy tomato‑based curry with cottage cheese cubes.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "price": "250",
    "availability": "https://schema.org/InStock"
  },
  "nutrition": {
    "@type": "NutritionInformation",
    "calories": "350 kcal"
  }
}
```
*(Repeat for each menu item – at least 20 items as per design spec.)*

## 4. Heading & Semantic HTML Recommendations

- Use a single `<h1>` per page that matches the page title.
- Follow with `<h2>` for major sections (e.g., “Our Story”, “Menu Categories”, “Reserve a Table”).
- Wrap the main content in `<main>`, navigation in `<nav>`, and footer in `<footer>`.
- For the menu page, each category should be a `<section>` with an accessible `<h2>` and a `<ul>` of `<li>` items.
- Add `aria-label` to the persistent “Reserve a Table” CTA button for screen‑readers.

## 5. Image Optimization

- Replace placeholder images with **placehold.co** URLs that reflect the content (as per the project’s image rule).  
  - Hero banner: `https://placehold.co/1200x500/131921/FF9900?text=Haveli+Bistro+Restaurant`
  - Menu item images: `https://placehold.co/400x300/FF9900/white?text=Paneer+Butter+Masala` (and similar for each dish).
- Ensure all images include descriptive `alt` attributes (e.g., `alt="Paneer Butter Masala – creamy tomato curry"`).

## 6. Performance & Accessibility Tips

| Area | Recommendation |
|------|----------------|
| **LCP** | Serve hero image via `srcset` with WebP fallback; keep image size ≤ 120 KB. |
| **CLS** | Reserve space for images using width/height attributes or CSS aspect‑ratio. |
| **FID** | Keep all JavaScript (reservation validation, toggle) under 30 KB and defer non‑critical scripts. |
| **Dark/Light Mode** | Use CSS custom properties (`--bg`, `--text`) and respect `prefers-color-scheme`. |
| **Fade‑in Animations** | Use `animation: fadeIn 0.4s ease-out` with `prefers-reduced-motion: reduce` to disable for users who request it. |
| **Filterable Gallery** | Implement lazy‑loading (`loading="lazy"`) and use IntersectionObserver for scroll‑fade effects. |

## 7. Internal Linking & CTA Placement

- Add a **sticky header CTA** (“Reserve a Table”) linking to `/reservation.html`.
- Include contextual CTA buttons after each menu category and in the gallery section.
- Ensure every page links back to the home page via the logo (`<a href="/index.html">`).

## 8. Sitemap & Robots.txt Confirmation

- The generated `public/sitemap.xml` lists all core pages with appropriate `changefreq` and `priority`.
- `public/robots.txt` allows all crawlers and points to the sitemap.

## 9. Next Steps for Front‑End Team

1. Insert the meta, OG, and Twitter tags into each page’s `<head>` as per the table above.  
2. Embed the JSON‑LD scripts (Organization, WebSite, BreadcrumbList, MenuItem) before the closing `</body>` tag.  
3. Verify image URLs use the `placehold.co` format and include meaningful `alt` text.  
4. Run the pages through Google’s **Rich Results Test** and **PageSpeed Insights** to confirm schema detection and performance goals.  
5. After implementation, request a re‑crawl via Google Search Console.