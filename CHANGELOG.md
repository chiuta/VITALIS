# Changelog

## 1.2.1 — 2026-12-27

- Semnalează unități greșite la biomarkeri; importul cere confirmare și nu golește datele
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 1.2.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere.

## Neversionat — 2026-12-13 (remedieri P0)

- Avertisment medical vizibil în partea de sus a paginii, în toate cele 8 limbi (inclusiv „revizie medicală necesară”: conținutul nu a fost verificat de un specialist; urgență: 112).
- Eliminate linkurile comerciale către biohacking360.com (butoanele „Cumpără bilete” și „Site oficial”), în acord cu principiul trade-free; sursa rămâne menționată ca text.
- Atenuate formulările promisiv-comerciale (titluri de rezultate, descrieri expo) în toate limbile.
- Hash-urile CSP/integritate recalculate.

## 1.1.5 — 2026-12-13

Audit adversarial (13 decembrie 2026):

- Reparat: aplicația nu mai pornea deloc. Scriptul principal fusese modificat la relicențiere (2 decembrie) fără recalcularea hash-ului din Content-Security-Policy, așa că browserul îl bloca; pagina rămânea fără conținut, fără limbi și fără calculatoare. Hash-ul a fost refăcut, iar testul `tests/app.test.mjs` trece din nou.
- Securitate: service worker-ul nu mai pune în cache, sub cheia paginii, răspunsul oricărei navigări. Înainte, deschiderea unui link către o cale inexistentă (404) sau către o imagine înlocuia copia offline a aplicației cu acel răspuns. Acum intră în cache doar pagina aplicației, primită cu 200, de la aceeași origine, fără redirecționare.
- SEO: descriere în română (110–160 de caractere), `canonical`, Open Graph și Twitter, JSON-LD `WebApplication`, `meta referrer`, `robots.txt`, `sitemap.xml`.

## 1.1.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 1.1.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 1.1.2 — 2026-11-17

- Older-browser compatibility (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kit 1.8.0 brings the compatibility layer (fallbacks for APIs missing in old engines), and JavaScript syntax newer than ES2017 was replaced with equivalent forms where it existed; newer regular expressions and `import()` go through fallbacks. No functional changes intended. Verified with an ES2017 parser and in a simulated old engine, not on real devices.

## 1.1.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 1.1.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 1.0.2 — 2026-11-15

- Changed: shared interface kit refreshed — the button inside notifications gets a larger touch target (40 px). No change to the app's own logic or texts.

## 1.0.1 — 2026-11-15

- New: hyper-detailed fractal textures (fff-texturi 1.1.2) — the background and large surfaces (cards, panels, headers, buttons; tabs and dialogs that are hidden at load, once they open) get a locally generated material (WebGL2, no network, no images) that tiles seamlessly; the app keeps its own colours. Turn it off in the "Transparency" dialog or with `?notex=1`.

## 1.0.0 — 2026-11-06

- Adopt the fff-kit (transparency dialog, safe backup/restore), `#app-version`, application-version/last-updated metas, `app.json`.
- Replace native `alert`/`confirm` with accessible `FFF.dialog` dialogs.
- Add own test suite and axe-core verification (0 violations).
