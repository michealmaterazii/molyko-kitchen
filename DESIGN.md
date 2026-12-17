---
name: Molyko Kitchen
description: A Cameroonian restaurant in Molyko, Buea, that sells by its photographs and takes every order on WhatsApp.
colors:
  ground: "#f5f1e8"
  surface: "#ebe5d6"
  ink: "#14211b"
  muted: "#5a635b"
  forest: "#08281a"
  on-forest: "#f5f1e8"
  steam-gold: "#b89a59"
typography:
  display:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  none: "0px"
  button: "2px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  section-top: "120px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-forest}"
    rounded: "{rounded.button}"
    height: "48px"
    padding: "0 24px"
  visit-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "48px"
  menu-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
---

# Molyko Kitchen design

## Overview

A classic restaurant website played straight, the "The usual" direction the owner chose. The photographs carry the colour and the appetite. The page itself stays quiet: a cream ground, deep forest ink taken from the Fako bowl logo, one serif for headings and one plain sans for everything people read. The bar is Ikoyi, Akoko and Eleven Madison Park: one action, plain menus with prices, and nothing written over a photograph.

The page is built with the design-taste kit (`assets/system.css`, `assets/motion`, `assets/layout`) as a place page: six screens (hero, visit, menu, kitchen, orders, the close with the footer), each exactly one screen tall at 1440x900.

## Colors

- **Ground** `#f5f1e8` is the page. **Surface** `#ebe5d6` is the one full band (the menu) and the visit panel.
- **Ink** `#14211b` for all text people read; **muted** `#5a635b` only for labels, dish descriptions and the legal row.
- **Forest** `#08281a` is the one filled button, the focus ring and links. It is the logo's bowl colour.
- **Steam gold** `#b89a59` lives only in the logo's steam. Never use it for text or buttons.

## Typography

EB Garamond 400 for the h1, the h2s and the footer address; Jost 400 and 500 for the rest. Sentence case everywhere, no tracked capitals. List text (menu rows, hours, order cards) stays at 16px; 13px is only for group labels.

## Layout

A 1200px column (x 120 to 1320 at 1440) on 12 columns with 24px gutters. Every split is 6/6 on the line at x 732: the head-row line beside each h2, the visit panel and its photograph, the menu groups and their photograph. Sections are one screen; on a phone the menu and the orders take two.

- Hero: one full-bleed photograph (480px tall at 1440) with nothing on it, the words below.
- Visit: the panel and a square photograph, the panel stretched to the photograph's height.
- Menu (tall-small): two groups of four rows on the left with a 4:3 photograph under them; the tall photograph on the right develops once as it scrolls in (picture-develops).
- Kitchen (trio): 4:5, 1:1 and 4:3 photographs with tops on one line.
- Orders: three 4:3 cards for delivery, pick-up and a table.
- Close: the h2, one line, the button, then the full logo across the column.

## Elevation & Depth

Flat. No shadows, gradients or glass. Depth comes from the photographs and one ground change (the menu band).

## Shapes

Square photographs and panels (radius 0); buttons 2px.

## Components

- **Primary button:** forest fill, 48px tall, label 16px Jost 500, a drawn arrow on the hero and close copies. "Order on WhatsApp", word for word, in the nav, the hero, the close and the phone bar, and nowhere else.
- **Text link:** ink with an underline that draws on hover and a 3px arrow nudge (kit `.link`).
- **Menu rows:** name 16/24 500 and price right in tabular figures, a muted description under it, a 1px rule closing each row.
- **Order card:** 4:3 photograph, a hairline, a 13px label, a 20px title, one or two sentences, one WhatsApp link with a prefilled message.
- **Phone bar:** one full-width "Order on WhatsApp", shown only once the hero's button has scrolled away.

## Do's and Don'ts

- Do use real photographs of food and rooms, credited on `credits.html`; never AI images.
- Do keep the logo files in `assets/brand/` as they are; the top bar uses `logo-nav.svg` (no tag line), the close uses `logo.svg`.
- Do keep one main action and its exact wording.
- Don't put words, scrims or gradients on photographs.
- Don't add eyebrow labels above headings, carousels, tabs or scroll-in fades; the hero's entrance and the one developing photograph are the only motion besides hover and press.
- Don't print a street, postcode or phone number; the address is "Molyko, Buea" until the real street is known.
