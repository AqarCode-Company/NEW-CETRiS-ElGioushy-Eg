# Content and brand

The site exists to help buyers get the product. Its measure of success is the number of buyers who open a WhatsApp inquiry each week, so the WhatsApp path must stay easy to find.

This is a site for one product, not a catalog of the parent company.

## Names

| Use | English | Arabic |
| --- | --- | --- |
| Product | NEW CETRiS | نيو سيترس |
| Company | El-Gioushy Industrial Detergents | الجيوشي للمنظفات الصناعية |

The Arabic product name follows the bottle label. `el-geoushy` and `ElGeoushy` are internal folder and project names, not public spellings.

## Confirmed facts

| Fact | Value |
| --- | --- |
| Product | Multi-purpose cleaner in a 1-liter trigger spray bottle |
| Directions | Spray, wait 30 seconds, wipe with a dry cloth |
| Uses | Kitchen, bathroom, ceramic, cars, carpets, upholstery |
| Variants | Orange, green, purple, white |
| Offer | Two bottles for EGP 100; the brand's offer post adds shipping on top |
| WhatsApp | 01016264326 (international format `+201016264326`) |
| Facebook | [CETRiS1.ElGioushy](https://www.facebook.com/CETRiS1.ElGioushy/) |
| Instagram | [new_cetris](https://www.instagram.com/new_cetris/) |
| Location | Zefta, Gharbia, Egypt (`30.6227343, 31.2289189`) |

Public copy also tells visitors to follow the bottle instructions and to test a small hidden area first.

## Not confirmed

Do not publish these until the owner confirms them:

- Whether the variants differ in formula or fragrance. The labels show fruit and flowers, but the site names variants by color only and its FAQ says that no difference is confirmed.
- Shipping cost, offer dates, stock, and discount percentages.
- Ingredients, certifications, test results, and health or safety claims.
- Ratings, review counts, and testimonials.
- The exact Google Maps listing and its Place ID.

## Images

- Use only the owner's product images or images published on the brand's official pages. Do not generate or alter bottle artwork.
- Products named "Cetris" on marketplaces may belong to another brand. Do not use their photos.
- The bottle originals are in `el-geoushy/public/products/`, and the cutouts used on the site are in `el-geoushy/public/assets/products/`. Images taken from the brand's official pages go in `el-geoushy/public/assets/social/`, cropped only, and are listed in `src/features/product/data/social-media.ts`. Skip posts that make unconfirmed claims.

## Google Maps and reviews

The map embed and the directions link use the coordinates above. The listing and review links open a Google Maps search for the company, because the exact listing is not confirmed.

After the owner confirms it, replace `googleMapsListingUrl` and `googleReviewUrl` in `product.seed.ts`. A direct review link has the form `https://search.google.com/local/writereview?placeid=<PLACE_ID>` and needs a verified Place ID.
