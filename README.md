# ÉLANOR

> *Redefining elegance for a new generation.*

A responsive, static luxury fashion brand website built with semantic HTML, a shared CSS design system, and vanilla JavaScript — zero build step required.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Brand hero, department cards (Men/Women), statement banner, and new arrivals |
| Shop | `SHOP.html` | Category overview and filterable, searchable product catalog |
| Men | `MENS.html` | Men's collection with category filtering |
| Women | `WOMEN.html` | Women's collection with category filtering |
| Lookbook | `LOOKBOOK.html` | Seasonal editorial campaigns |
| About | `ABOUT.html` | Brand story, philosophy, and standards |
| Contact | `CONTACT.html` | Inquiry form with inline client-side validation |

## Project Structure

```text
Elanor/
├── index.html
├── SHOP.html
├── MENS.html
├── WOMEN.html
├── LOOKBOOK.html
├── ABOUT.html
├── CONTACT.html
├── css/
│   └── styles.css   # Shared design tokens, responsive layout, components
├── js/
│   └── main.js      # Mobile nav, search, category filters, reveals, forms
├── .gitignore
└── README.md
```

## Features

- **Shared Design System:** Centralized CSS custom properties in `css/styles.css` with `Playfair Display` and `Inter` typography.
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile with a collapsible navigation menu.
- **Live Filtering & Search:** Filter catalog items by category or search keyword (supports `?category=` and `?q=` URL parameters).
- **Accessible Forms:** Inline validation and live feedback (`aria-live="polite"`) for newsletter signups and contact inquiries.
- **Scroll Reveals:** Subtle entrance animations powered by `IntersectionObserver` with graceful fallback.

## Running Locally

Open `index.html` directly in any browser, or serve locally with Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
