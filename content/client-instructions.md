# Client instructions – Kevin Quinn, Quinn HQR

Kevin's specific requests for the website. Follow these on every page and in every file.

## 1. Never use the street names of the residential projects

The residential projects must not be identifiable by address.

- Never show any street name, house name or house number from Kevin's photo references (the `kevin_photo_ref` column of `brand/photo-captions.csv`). They are deliberately not written out here, because this file is part of the public repository.
- This applies to the page text, captions, alt text, image filenames, page titles, headings, link text and code comments.
- Describe residential projects only by type and area, using the captions in `brand/photo-captions.csv`, for example "High-Quality Residential Refurbishment in London W1" or "Country House Refurbishment in Surrey".
- The hotel projects (The Langley and The Wellesley) may be named.
- The street names only appear in `brand/`, which is never published. Before each publish, search every file outside `brand/` for the names in that column and remove any you find. Note that GitHub Pages serves every file in the repository, including `content/` and `CLAUDE.md`, not just the pages.

## 2. Reference websites for style (loose reference only)

Kevin likes the general feel of these consultancy websites. Use them as loose inspiration for the tone, layout and how photography is used. **Do not copy** their text, images, logos, colours or exact layouts. Quinn HQR keeps its own brand (Midnight #101C2E and Champagne #CDBB97, Option C, approved December 2026; see CLAUDE.md).

- BTP Group: https://www.btpgroup.com
- Corrigan Gore: https://corrigangore.com (Kevin wrote this as www.corigangore.com, which is a typo)
- Beadmans: https://beadmans.co.uk

Common features worth taking from them:
- large, high-quality project photography as the main visual element
- a short, confident statement of what the firm does, high on the home page
- a clean, uncluttered layout with plenty of white space
- simple navigation: About, Services, Projects, Careers and Contact
- projects grouped by type, such as luxury residential and hotels
- contact details and company information in a full footer.
