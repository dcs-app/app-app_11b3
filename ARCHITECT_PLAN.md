# Project: Haveli restaurant 2

## Tech Stack

**Framework:** static-html  
**State:** none  
**Styling:** vanilla-css  
**Data:** none  
**Auth:** none

## Database Schema
No database — static content only

## API Endpoints
No backend — all forms simulated client-side (reservation form posts to a simulated success flow)

## Frontend Components / Pages
- index (homepage with hero, opening hours, featured menu highlights, reservation CTA)
- menu (menu categories: Starters, Mains, Breads, Sides, Desserts; price ranges and allergen labels)
- reservation (validated booking form with client-side feedback and success state)
- about (story, chef/heritage, values)
- contact (contact details, map embed placeholder, phone/email placeholders)

## Critical Requirements
1. Reservation form: client-side validation (date >= today, party size, required fields), accessible success message, and simulated booking flow (button states).  
2. Menu: clear category structure, price-range placeholders (e.g., ₹120–₹350), dietary/allergen labels (veg, contains-nuts, gluten) and "Call to confirm" notes for availability.  
3. Opening hours + location: visible on homepage and footer; contact page includes map embed placeholder.  
4. Persistent "Reserve a Table" CTA accessible from all pages (header CTA and in-page CTAs).  
5. Responsive, accessible HTML with semantic markup, good contrast, and reduced-motion support.

## Complexity Rating
Medium — static site but includes interactive reservation form, structured menu with labels, and accessibility requirements.