# By Nass Beauty Lounge — PRD

## Original Problem
Build a cinematic, studio-tier luxury landing page for "By Nass Beauty Lounge", a premium hair, nails, eyelashes, and high-end aesthetics salon (Guéliz, Marrakech). French content. Velvet Midnight Black + Rose-Gold #D4B2A7 + Cream-White typography. 3D parallax hero, word-by-word title reveal, glassmorphic floating navbar (hides on scroll down / reveals on scroll up), Services tabs with real pricing, editorial bento gallery with fullscreen lightbox, booking form + WhatsApp, dark-canvas footer with dark map.

## User Choices
- Réservation: form + WhatsApp link
- WhatsApp: 0660299190
- Address: en face Hôtel Diwane & Spa, 24 Rue Yougoslavie, Guéliz, Marrakech 40000
- Typography: Playfair Display (display) + Inter (body)
- Animations: Framer Motion — full cinematic + 3D parallax

## Architecture
- **Frontend**: React 19 + Tailwind + shadcn/ui (Tabs) + framer-motion + sonner (toasts) + lucide-react (icons)
- **Backend**: FastAPI + Motor (MongoDB) — POST/GET `/api/bookings`
- **Single route** `/` (landing page)

## Implemented (Dec 2025)
- [x] Hero with parallax (3 layers) + word-by-word reveal + marquee
- [x] Glassmorphic Navbar with scroll-up reveal logic
- [x] Services Tabs (4) with full real pricing menu (cils 250–599 DH, manucure 150–399 DH, pédicure 184–392 DH, etc.)
- [x] Atelier manifesto section with stats
- [x] Gallery bento grid (12 images) with fullscreen lightbox (keyboard nav)
- [x] Reservation form POSTing to `/api/bookings` + WhatsApp deep link
- [x] Dark Canvas Footer with embedded dark-styled Google Map, hours, Instagram, WhatsApp
- [x] All Supabase image URLs integrated
- [x] data-testid on every interactive element
- [x] Backend tests pass 100%, Frontend tests pass 100%

## Backlog (P0 / P1 / P2)
- **P1**: Multi-language toggle (FR / EN / AR)
- **P1**: Admin dashboard for staff to view/manage bookings
- **P1**: Email/WhatsApp confirmation automation on booking
- **P2**: Loyalty / gift card module
- **P2**: Rate limiting + captcha on booking form
- **P2**: SEO meta tags + OG images, structured data (LocalBusiness)
- **P2**: Migrate FastAPI to lifespan handler
