# Molyko Kitchen

**A concept restaurant website, designed and built by materazii Micheal.**

Molyko Kitchen is not a real business. It is a portfolio project that shows how a Cameroonian restaurant in Buea could look and sell online: a calm, classic fine-dining look, ordering straight to WhatsApp, and a site that feels just as good on a phone.

**Live site:** https://michealmaterazii.github.io/molyko-kitchen/

![Molyko Kitchen on desktop](docs/preview-desktop.jpg)

<img src="docs/preview-phone.jpg" alt="Molyko Kitchen on a phone" width="292">

## What's on the page

1. **Opening screen:** soya and plantain on the charcoal, the headline "Cameroonian kitchen in Molyko, Buea" and one "Order on WhatsApp" button
2. **Visit:** Molyko, the opening hours (today marked) and delivery across Buea, beside the dining room
3. **Menu and prices:** "From the pot" and "From the grill", four dishes each in FCFA; the large photo develops like a print as it scrolls in
4. **Our kitchen:** three photographs of three sizes
5. **Three ways to order:** delivery, pick-up or a table, each opening WhatsApp with a ready-made message
6. **The close and footer:** the order button, the Molyko Kitchen logo set large, the address, hours and photo credits

On a phone a bar with "Order on WhatsApp" stays at the foot of the screen once the first button has scrolled away.

![The whole page on desktop](docs/full-page.jpg)

## Design

| | |
|---|---|
| Logo | Mount Cameroon (Fako, above Buea) rising from a serving bowl, with gold steam. Files in `assets/brand/`: SVG logos for light and dark grounds, the mark alone, the favicon and a 1080 px profile picture |
| Look | The classic restaurant site, at the level of Ikoyi, Akoko and Eleven Madison Park: photographs lead, one action, plain menus with prices, nothing written over a photo |
| Colours | Cream ground `#f5f1e8`, a deeper cream band `#ebe5d6`, green-black ink `#14211b`, forest green `#08281a` (from the logo) for the one button; gold only in the logo's steam |
| Fonts | [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) for headings, [Jost](https://fonts.google.com/specimen/Jost) for text |
| Motion | The opening screen enters once; one photograph develops as it scrolls in; links, photos and buttons answer the pointer and press on tap. Everything rests when the device asks for reduced motion |

The full design system is written down in [DESIGN.md](DESIGN.md).

## How it was made

Built in Claude Code with a set of design skills: tasteskill (layout, palette and type dealt by rules, plus a checker and finish gate the page passes), Impeccable (product brief, anti-pattern scan, DESIGN.md), Emil Kowalski's design-engineering skills (UI research on the reference restaurants, phone feel, layout-shift and motion checks) and the getdesign.md library of brand design systems.

Plain HTML, CSS and JavaScript. No framework and no build step, so it loads fast on mobile data. Hosted free on GitHub Pages.

```
index.html          the page
credits.html        photograph credits
DESIGN.md           the design system
assets/brand/       the logo files
assets/photos-mk/   photographs (with phone-sized copies)
assets/*            the design kit's CSS and scripts the page uses
```

## Credits

Photographs are real, free stand-ins from [Unsplash](https://unsplash.com), used under the Unsplash licence; every photographer is named in [credits.html](credits.html). A real client's own photographs would replace them. Prices and opening hours are placeholders.

---

Want a website like this for your business? WhatsApp **+237 650 304 701** or Instagram **[@micheal.materazii](https://instagram.com/micheal.materazii)**.
