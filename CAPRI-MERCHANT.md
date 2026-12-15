# CAPRI product and collection setup

Work in **Online Store → Themes → dawn/capri-storefront → Customize**. Confirm the theme is unpublished before saving. Product data, pages, collections and menus are shared across themes. Previewing a theme does not isolate changes to those records. Use a development store for private testing or choose approved existing records.

## One product template

Choose **Products → Default product** and select a representative item in the preview. Use this layout for tops, shorts, trousers, footwear, slides, hats, socks and accessories. Change the data per product. Changes to the template affect all products assigned to it.

1. Under **Product information**, choose Stacked for a single photo column, Columns for a two-column gallery or Thumbnail with the vertical rail for a compact view. The rail applies to Thumbnail on desktop. Media size changes the split between photos and information. Keep zoom set to lightbox. Test a single image, multiple images and a product without media.
2. Adjust sticky information, spacing, mobile counter and page width. On phones the counter requires multiple visible slides and compatible thumbnail settings. Use the **CAPRI campaign** section below the product for full-width editorial media. Connect a product-specific dynamic source where available.
3. Set up actual Color and Size options in **Products**. Use Shopify category color swatches and assign media to each variant. In the theme editor use the Variant picker block, Button style and Square swatches. Use real availability and prices. Dawn updates the selected variant, price, availability and linked media.
4. Keep a single Buy buttons block. Set **Available button label** on Product information or leave it blank for translated Dawn text. Solid purchase button controls whether to keep a solid style alongside accelerated checkout. Configure accelerated checkout inside Buy buttons. The optional mobile bag button appears after the original button scrolls above the viewport, while product details are still in view. It uses the same variant and quantity. Choose the cart type under Theme settings.
5. Reorder the title, price, quantity, description and optional details. Add Inventory status and SKU blocks when needed. Hide inventory quantity if you prefer. Avoid duplicating information in Description and Product detail.

## Product metafields

In **Settings → Custom data → Products** (also called **Metafields and metaobjects → Products**), choose **Add definition** for each field you need. Enter a friendly name, the exact namespace and key, and the indicated single-value type. Allow storefront read access if prompted. Save, then edit an approved product and fill in its Metafields area.

| Name | Namespace and key | Type | Use |
| --- | --- | --- | --- |
| Size guide | `custom.size_guide` | Page reference | A page containing the correct chart for this product |
| Sizing notes | `custom.size_notes` | Rich text | Measurement instructions or additional context |
| Materials and composition | `custom.materials` | Rich text | Verified composition |
| Fit | `custom.fit` | Rich text | Cut and fit guidance |
| Model measurements | `custom.model` | Rich text | Approved measurements and size worn |
| Care instructions | `custom.care` | Rich text | Care label information |
| Shipping and returns | `custom.shipping` | Rich text | Applicable policy or link |

Under **Product information → Product detail**, choose a field, edit its heading and optionally supply fallback text or a dynamic source using the database icon. The selected field wins. Empty entries disappear. Leave shared fallbacks blank for category-specific content.

### Size guide

Create a page under **Online Store → Pages** for each verified chart and make it available to the online store when authorized. Use the page editor to insert a table with named column headers, units, measurement method and any verified regional sizing. Keep conversions specific to that product line. Assign that page to the product's Size guide field. Reuse it only for products with the same sizing.

In the **Size guide** block, set the button name. A product page reference overrides the shared fallback page. Sizing notes override the shared notes independently. Leave both shared fields blank if guides differ across categories. The button disappears when there is no chart or text. Check keyboard access, Escape, focus return and table scrolling on a narrow phone.

## Photography

- Use consistent 4:5 portraits around 2000 × 2500 pixels. Keep subject scale, lighting and margins consistent. For square accessories use 2000 × 2000 pixels. Avoid stretching source images.
- Lead with a clear front or three-quarter view, then alternate or back view, fit on body, detail, construction and optional movement video. For footwear include side, top and sole. Match variant images to their colors.
- Set informative alt text and focal points. Use 2560 × 1440 campaign images, a separate 1440 × 2560 phone crop for slides and a wide 2400 × 960 image for collection headers.

## Collections and recommendations

Choose **Collections → Default collection → Collection banner**. Configure title visibility, description, vertical padding and an optional category menu from **Content → Menus**. Use the standard collection image for a split layout or **Wide campaign above title** for a panorama. For different panoramas create a collection metafield called `custom.campaign` of type File restricted to images and connect it with the dynamic source button. Avoid showing the same image twice.

In **Product grid**, select columns, image ratio, hover, quick add, count, sorting and filter layout. Define filters in Shopify Search & Discovery. The empty message and optional recovery link apply to an empty collection. A filtered collection with zero matches keeps the native reset link. Add or reorder CAPRI editorial sections around the grid as needed.

On the product template, use **Related products** for Shopify suggestions. Add **Complete the look** for complementary items selected in Search & Discovery, or choose Manual and select items directly. Manual selections apply to the template unless linked to a dynamic product list. For product-specific selections, create `custom.look` as a list of product references and connect it to Manual products. **From this collection** uses a selected shared collection or the current collection context. It hides when membership cannot be confirmed. Each section has its own heading, limits and visibility. Exclude irrelevant pairings by leaving the section hidden. The current product is excluded.

## Before release

Use approved test data with two or more colors and sizes, a sold-out variant, an unavailable combination, different prices, multiple images, video, a single-image product and a product without a guide. Include a wide chart, an empty collection and a populated collection with filters. Check keyboard and mobile navigation, zoom, size guide, stock and price changes, quantity rules, bag feedback, removal, both cart types and checkout handoff. Test section reordering and reloading in Customize. Do not place an order during preview testing.
