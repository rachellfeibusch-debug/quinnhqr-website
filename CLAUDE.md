# Quinn HQR website – standing instructions

Website for **Quinn HQR Ltd**, a boutique Quantity Surveying and Project Management consultancy (London and Farnham).
Live address: **https://www.quinnhqr.com** (domain registered with GoDaddy).
Built and maintained by Rachel for the client, Kevin Quinn.

## Source material
- All words: `content/quinnhqr.md` (one heading per page). Use this wording; do not invent claims, figures, clients or projects.
- Lines in the content file starting **TODO** are open questions. Never publish them. List any that are still open whenever you report back.
- Project photo captions and web filenames: `brand/photo-captions.csv`. This file is kept in `brand/` because Kevin's references contain street names.
- **Kevin's requests: `content/client-instructions.md`. Read it before any work.** It covers never using the residential street names, and the reference websites for style.
- `brand/` holds originals and private material (Kevin's documents, full-size photos). It is never published: it is listed in `.gitignore`. Never copy a file from `brand/` into the site unchanged. Always make a web-ready copy in `images/`.

## Pages and addresses
| Page | Address | File |
|---|---|---|
| Home | / | index.html |
| About (company, Kevin, Colette) | /about/ | about/index.html |
| Services | /services/ | services/index.html |
| Projects (gallery and client list) | /projects/ | projects/index.html |
| Careers | /careers/ | careers/index.html |
| Contact | /contact/ | contact/index.html |
| Privacy | /privacy/ | privacy/index.html |
| Not found | — | 404.html |

This is a new site, so there are no old addresses to preserve.
The header, mobile menu and footer must be identical on every page. Privacy is linked from the footer, not the main menu.

## Brand
Colour scheme Option C, "Midnight & Champagne", approved by Kevin in December 2026.

| Colour | Hex | Use |
|---|---|---|
| **Midnight** (primary) | #101C2E | Headings, header and menu text, links, the home hero banner, contact strips and the footer |
| **Champagne** (accent) | #CDBB97 | Accent only: thin rules and dividers, button outlines on Midnight backgrounds, and the logo |
| **Pewter** (secondary) | #6E7681 | Secondary text, only on pure white (#FFFFFF) |
| **Silver Mist** | #DADDE1 | Panels, borders and dividers |
| **Frost White** | #F4F5F6 | Page background |

- Body text: Midnight on white or Frost White. Text on Midnight backgrounds: white or Frost White.
- **Never** use Champagne for text on light backgrounds: it is too pale to read (1.9:1 on white). Champagne text on Midnight is fine (9.1:1).
- Button outlines: Midnight on light backgrounds (Champagne is too faint against white, 1.9:1); Champagne on Midnight backgrounds.
- Pewter passes only on pure white (4.6:1). **Never** use it for small text on Frost White (4.2:1, fails).
- All text must meet WCAG AA contrast (4.5:1).
- **Font:** Arial (requested by Kevin, December 2026), with no web-font files and nothing loaded from Google Fonts:
  `font-family: Arial, Helvetica, sans-serif;`
  Headings in the same family at a heavier weight. Use generous letter-spacing on small capitals labels, to echo the logo.
- Tone: calm, premium and understated (high-end residential and hotel clients). Plenty of white space, large photography and restrained colour.

### Logos (images/logo/)
| File | Use |
|---|---|
| quinnhqr-logo-no-tagline-dark.svg | Header on light backgrounds (default site logo) |
| quinnhqr-logo-no-tagline-light.svg | On Midnight or dark photo backgrounds, e.g. the footer |
| quinnhqr-logo-full-dark.svg / -light.svg | Full logo with the tagline. Only where it can be shown large, e.g. home hero |
| quinnhqr-logo-symbol-dark.svg / -light.svg | Building symbol on its own, for small spaces |

The logo's small tagline is unreadable below about 300 px wide, so use the no-tagline version in the header.

### RICS logo (images/accreditation/)
- `regulated-by-rics-white.png`: the official white "Regulated by RICS" logo (from the Quinn HQR Brand Pack, December 2026). Used in the Midnight footer of every page, directly on the Midnight background, at least 150 px wide.
- `regulated-by-rics.jpg`: the official standard logo, confirmed November 2026. Used on light backgrounds: the About page and near the home page introduction.
- Alt text "Regulated by RICS". Use both exactly as supplied: no recolouring, cropping, stretching or effects, with clear space around them.

### Favicons and share image (images/)
`favicon.svg`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png`, and `og-share.jpg` (1200 × 630).

## Other images
- `images/team/kevin-quinn.jpg`, `images/team/colette-quinn.jpg`: About page.
  Colette's photo is only 400 × 400 px, so show it no larger than that (a higher-resolution original has been requested).
- `images/backgrounds/every-detail-accounted-for.jpg`: drawings with the motto "Every detail accounted for" baked into the image. Suits the home hero or a banner, and must not be cropped through the text. Give it alt text that includes the motto. The full wording must be visible at every width from 360 px; on phones (below 600 px) the home page frames the left part of the image so the words are larger, and wider screens show the whole image.
- `images/backgrounds/rolled-drawings.jpg`: rolled architectural drawings. Suits a page banner (Services or Careers).
- `images/office/london-office-grosvenor-gardens.jpg`: Contact page, London office (697 px wide, so keep it small).
- `images/office/farnham-office-the-granary.jpg`: Contact page, Farnham office card (1200 × 675, number plates blurred). Alt text "Quinn HQR Farnham office, The Granary, Farnham". Made from `brand/farnham-office.jpg`, which Rachel supplied in December 2026.
- `images/projects/`: the project photo library, named exactly as in `brand/photo-captions.csv`.

### Adding the project photo library
Rachel will put Kevin's original photos in `brand/photos-originals/`. When asked to add them:
1. Match each original to its row in `brand/photo-captions.csv` by Kevin's reference (the start of the original filename).
2. Save a web copy into `images/projects/` with the `web_filename` from the CSV: JPG, longest edge 2000 px, quality about 80, and EXIF and GPS data removed.
3. Original filenames contain street and house names. **These must never appear on the site**, in filenames, alt text or captions. Captions come from the CSV only.
4. Report any photo with no CSV row, and any CSV row with no photo. (Kevin's index listed 06h eight times; the seven extra rows were removed from the CSV in November 2026.)
5. Original photos are never enlarged. Blur any house number, door number or car number plate in the web copy.
6. /projects/ shows one slider gallery with every photo in the order of `brand/photo-captions.csv`. Each slide shows the photo with its caption underneath; the alt text is the caption. No photo count anywhere. Previous/next buttons, left/right arrow keys and swiping; photos keep their proportions (never stretched or cropped). It moves on automatically every 5 seconds with a gentle transition, looping after the last photo, and keeps moving when the mouse is over it (Kevin, December 2026: no hover pause and no Pause/Play button). It pauses while the photo or its arrows have keyboard focus, pauses for 10 seconds after an arrow click, key press or swipe, and does not autoplay when the device is set to reduce motion. Plain JavaScript (`js/slider.js`), no libraries, nothing loaded from other websites.

## Functionality
- **Contact:** email links (mailto:) and a click-to-call phone link (tel:+447885967431). No contact form.
- **Offices:** London, 52 Grosvenor Gardens, London SW1W 0AU. Farnham, The Granary, Hones Yard, 1 Waverley Lane, Farnham, Surrey GU9 8BB (changed November 2026; the old Tilford address must not be used).
- **Footer email:** office@quinnhqr.com only, on every page. The privacy notice also uses office@quinnhqr.com.
- **Contact page emails:** office@quinnhqr.com, kevin@quinnhqr.com, colette@quinnhqr.com, in that order, each a mailto: link.
- **Maps:** a plain "View on Google Maps" link for each office. **No embedded maps.**
- **No cookies:** load nothing that sets cookies (no analytics, embedded maps, embedded videos, or external fonts or scripts). The site then needs no cookie banner.
- **Legal footer on every page:** company name, "Registered in England and Wales", company number 16980502, registered office and VAT number (exact wording in the content file).
- **RICS:** confirmed. Footer line "Quinn HQR Ltd is regulated by RICS." and the white RICS logo in the footer of every page, the logo on About, and "Regulated by RICS" near the home page introduction (see the content file).

## Quality bar
- A responsive static site in plain HTML and CSS, plus a little vanilla JavaScript only for the mobile menu and the projects slider. No frameworks, build tools or npm.
- Works on phones first. Check down to 360 px wide.
- Accessible: meaningful alt text, WCAG AA contrast, visible focus states, a skip link, semantic headings (one h1 per page), and an accessible mobile menu.
- Each page has a unique `<title>` and meta description, a canonical link to the https://www.quinnhqr.com address, and Open Graph tags using `images/og-share.jpg`.
- Images are compressed and sized for the web, with width and height attributes set.
- British English throughout.

## Hosting
- Hosted free on GitHub Pages from the `main` branch, root folder.
- Test first at `https://<username>.github.io/quinnhqr-website/`. Use **relative links** so the site works both there and on www.quinnhqr.com.
- **Do not add a CNAME file** until Rachel says the domain is being switched over. The steps for that day are in `SWITCHOVER.md`.
- `_config.yml` excludes `content/`, `CLAUDE.md`, `SWITCHOVER.md` and other notes from the published site. They are still visible in the public repository, which is accepted.
- Kevin's email (kevin@quinnhqr.com) almost certainly runs on this domain. When the domain is switched, only the A records and the www CNAME record are changed at GoDaddy. **Never touch MX records** or any other email records.
