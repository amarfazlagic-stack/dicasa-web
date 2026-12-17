# Di Casa – website (static version)

New one-page website for Restoran-Pizzeria Di Casa, Oborci / Donji Vakuf.
Plain HTML + JavaScript, no build step, no framework. Open `index.html` in a browser to view it.

## Files

| File | What it is |
|---|---|
| `index.html` | Layout and design. All styles are inline. A small script at the bottom draws the page from the data files. |
| `menu.js` | **The food menu**: 14 categories, 113 dishes, prices, names and descriptions in 4 languages (bs, en, de, ar). |
| `texts.js` | All page texts in 4 languages, plus the guest reviews. |
| `` | All photos and logos (already resized for the web). |

Fonts load from Google Fonts (Fraunces, Figtree, Noto Naskh Arabic, Noto Sans Arabic).

## Features to keep

- **Language switch** BS / EN / DE / عربي (header and menu). Arabic switches the page to right-to-left and shows the Bosnian dish name under each Arabic name, so waiters can read it.
- **Default language is Bosnian.**
- **QR code link:** `https://dicasa.ba/?qr=1#meni` opens the menu directly. Only for QR visitors, the language follows the phone: Arabic → ar, German → de, other foreign languages → en, Bosnian/Croatian/Serbian/English → bs.
- **Menu categories** switch the dish list and the photo next to it.
- Phone numbers are `tel:` links, Booking button links to the Di Casa Dreams apartments, reviews link to Google.

## Requirement from the owner: editing prices himself

The owner must be able to change prices (and occasionally dishes) without a developer. All menu data is already in **one file, `menu.js`**, separate from the design. Two good ways to give him access:

1. **WordPress (the domain already runs WordPress):** put this page on the site and make the menu editable in WP admin, e.g. a custom post type or ACF fields per dish (category, price, name/description per language). The page then outputs that data as `window.DICASA_MENU` in the same format as `menu.js`. The owner changes a price in a normal WP form.
2. **GitHub + static hosting** (GitHub Pages, Netlify, Cloudflare Pages): keep the site static and connect the repo for automatic deploys. The owner edits `menu.js` in the browser on github.com (pencil icon → change the price → "Commit changes"), and the site updates within a minute.

Either way, the domain and hosting should end up in the business's name, with the owner having his own login.

---

## Za vlasnika: kako promijeniti cijenu (ako stranica radi preko fajla `menu.js`)

1. Otvorite fajl **menu.js** (na GitHubu: klik na fajl, pa ikonu olovke ✏️).
2. Pronađite jelo, npr. `name: { "bs": "Margherita" ...`
3. Na početku tog reda promijenite cijenu: `price: "13,00 KM"` → `price: "14,00 KM"`.
4. **Ne brišite navodnike ("), zareze ni zagrade** – mijenjajte samo broj.
5. Sačuvajte (na GitHubu: zeleno dugme **Commit changes**). Stranica se osvježi za minutu.

Ako stranica bude u WordPressu, cijene ćete mijenjati u WordPress adminu, u obrascu za svako jelo.
