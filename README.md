# Ashmal & Sohaib — Wedding Invitation

A digital wedding invitation built with **React + Vite**, inspired by the *Sunset Courtyard* Mughal aesthetic.

## Features
- Interactive **carved ivory palace doors** entrance with pull/tap tassel animation and background wedding soundtrack (with mute/play control)
- Ambient floating rose, gold, and ivory petals canvas
- Interactive **Mughal arch gold-foil scratch card** to reveal the wedding dates (`14 · 15 · 16 JAN 2027`) with `.ics` calendar export
- Event showcase (**Mehndi**, **Barat**, **Walima**) with highlighted Sargodha venues and selectable venue tabs
- *Moments & places* gallery with lightbox preview
- **Bilingual English / Urdu (`اردو`) toggle** with RTL layout support
- WhatsApp **RSVP guest stepper** and **Send your duas** card with persistent love counter (`localStorage`)
- Responsive layout across desktop and mobile

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Optional Configuration
Set `whatsappNumber` (country code + digits only, e.g. `'923001234567'`) in `src/data/weddingData.js` to route RSVP and dua WhatsApp messages directly to a family phone number.
