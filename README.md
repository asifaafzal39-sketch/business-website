# Spice Garden

## Objective
A multi-page responsive sample restaurant website showcasing **Spice Garden**—its story, seasonal menus, dining halls, photo gallery, sample guest reviews, deals, contact information, and WhatsApp-ready table reservation form.

> **Sample data notice:** Spice Garden, its menu items and PKR prices, dining spaces, guest reviews, address, phone numbers, email, and social links are fictional placeholders created for demonstration purposes.

## Live link
https://asifa-spice-garden.vercel.app

## Tech stack and tools
- **HTML5** for semantic, accessible multi-page markup
- **CSS3** for mobile-first responsive layout, green/yellow/cream design system, hover transitions, scroll reveal, and reduced-motion support
- **Vanilla JavaScript** for shared navigation, dropdowns, hero slider, gallery lightbox, reviews carousel, menu tabs, hash deep-linking, and reservation validation (no frameworks or build step)
- Hosted as a static site on **Vercel**

## Project structure
- `index.html` — Home page (hero slider, highlights strip, Our Story, meal times, Services, Deals, Chef’s Signatures, menu banner, 6-image gallery with lightbox, 6-review carousel, Private Events & Catering, FAQ, reservation form)
- `menus.html` — Tabbed authentic Pakistani menu with 56 dishes across 6 categories (**Breakfast, Lunch, Dinner, BBQ & Grill, Desserts, Drinks**), live search box, dietary filter chips (`All`, `Popular`, `Vegetarian`, `Spicy`), and direct hash links like `menus.html#dinner` or `menus.html#desserts`
- `halls.html` — Four sample dining spaces (`#family-hall`, `#rooftop`, `#garden-lounge`, `#private-room`) with capacity, venue artwork, event hospitality inclusions, and "Book this hall" links that preselect the hall in the reservation form
- `contact.html` — Sample address, email, lunch and dinner phone numbers, 7-day opening hours table, social icons, embedded Google Map, guest comfort facilities, and reservation form
- `style.css` — Shared stylesheet used across all pages
- `script.js` — Shared JavaScript with a single `CONFIG` object at the top holding all placeholder contact details, social links, map URL, and opening hours
- `images/` — Six restaurant photos (`1.jpg` to `6.jpg`)

## Features
- **Shared sticky navigation:** Home, About Us, Menus, Halls (accessible dropdown supporting mouse, keyboard, and touch), Gallery, Contact Us, and a yellow **Book Now** `tel:` button. Highlights the current page and includes a mobile menu toggle.
- **Hero slider:** 3 full-width slides (`images/1.jpg`–`3.jpg`) with dark overlay, WhatsApp reservation CTA, previous/next arrows, dot indicators, pause/play button, and 5-second auto-play (disabled automatically when `prefers-reduced-motion` is set).
- **Menus with search, filters & deep links:** Accessible keyboard-navigable tabs for Breakfast, Lunch, Dinner, BBQ & Grill, Desserts, and Drinks (56 authentic Pakistani dishes with sample PKR prices), plus live search and `All / Popular / Vegetarian / Spicy` filter chips.
- **Gallery & lightbox:** Responsive 6-image grid (fixed path from `image/` to `images/`) opening an accessible lightbox modal with previous, next, close, counter, caption, and keyboard controls.
- **Reviews carousel:** 6 fictional sample reviews labelled **Sample reviews**, with responsive columns and navigation controls.
- **Reservation form:** Validates Name, Email, Pakistani mobile number (`03XXXXXXXXX`), Date (blocks past dates), Time (checked against that day's opening hours), and Persons (1–50), with optional Hall (preselected via `?hall=` from `halls.html`) and Message fields. Because there is no backend, submitting opens **WhatsApp** with the details pre-filled; users must press **Send** inside WhatsApp to complete the request.
- **Floating actions:** WhatsApp quick-chat button and scroll-triggered back-to-top button across all pages.

## How to run locally
1. Keep all HTML files, `style.css`, `script.js`, and the `images/` folder together.
2. Ensure `images/1.jpg` through `images/6.jpg` are present.
3. Open `index.html` directly in a modern browser (no server or installation required).
4. To update dummy contact details, WhatsApp number, social URLs, map URL, or opening hours, edit the `CONFIG` object at the top of `script.js`.

## Screenshots
[Add updated multi-page screenshots here]
