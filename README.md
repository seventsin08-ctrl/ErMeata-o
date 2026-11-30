# Brgy. ErMeataño Grill & Restaurant — Smart Menu

A mobile-first digital menu for dine-in guests. Plain HTML/CSS/JS with no build step.

## Features
- Animated intro: loader, rising embers, drifting smoke, and the "MENU" title dropping in letter by letter
- Promo marquee, a "Must Try" carousel, and red/gold section headers styled after the printed menu
- Sticky category bar that follows your scroll, plus cards that animate in as you scroll
- Item sheet with size options, quantity, and special instructions
- Order drawer with an 8% service charge and the Ihaw-Ihaw **3 for ₱100** discount applied automatically
- Order ticket to show staff, with **Send via SMS** and **Copy** buttons
- Time-aware rules in Manila time: weekday-only rice meals and the 3–6 PM Happy Hour bucket
- Search, and respect for the device's reduced-motion setting

## Table QR codes
Point each table's QR code to `https://<your-site>/?table=7`. The table number fills in by itself.

## Editing the menu
All items and prices are in `js/menu-data.js`. Photos are in `assets/img/` and were cropped from the printed menu.

## Run locally
```bash
python3 -m http.server 8080
```

## Deploy
`render.yaml` deploys the site as a Render static site. The files also work on any static host (Netlify, Vercel, GitHub Pages).
