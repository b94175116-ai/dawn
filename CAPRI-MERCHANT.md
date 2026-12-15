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

## Launch checklist

The four stages below separate theme capabilities from store configuration and release approval. A preview shares Shopify records with the live storefront. Saving a menu, product, page, market, policy or setting in Admin can affect other themes. Use a development store for isolated tests, including orders.

### 1. Completed in the theme

- **Shopping bag** uses Dawn's cart, discounts, quantity rules, line-item options, totals and Shopify Checkout. In **Customize → Theme settings → Cart**, choose the cart type, notes, empty message, shopping links, link label and destination. Blank labels follow the active language. Blank destinations use the all-products route. The native shipping notice links to Shopify's shipping policy when configured. Keep that policy empty until approved. Header controls the visible count.
- **Search** retains Shopify predictive results, keyboard interaction and results counts. Choose a menu in **Theme settings → Search → Suggested links**. Up to six links appear when starting a search or when no results match. Leave it unassigned to omit them.
- **Pages** use the existing page content, title, configurable width, spacing and optional navigation. Add imagery, rich text or other sections in Customize. Page content is specific to its page. Section settings are shared by pages with the same template.
- **SEO** uses Dawn's canonical link, titles, meta descriptions, Open Graph, social image, structured data and language selectors. Avoid adding a second SEO schema generator for the same product.
- **Password** retains Shopify access control. In **Customize → Password**, use the header logo or wordmark, password instructions, signup banner, color scheme and footer. Set a desktop image before selecting a mobile crop. A Shopify video takes precedence and starts on request. Remove heading, paragraph or email blocks to omit them. Use the footer social switch and configure real social profiles. This template alone does not enable protection.

#### Page templates

In the theme editor choose **Pages**, preview each template against approved content and save only to the intended theme. In **Online Store → Pages**, create or open the page, choose its **Theme template**, check visibility and save only when approved. Shopify's assignment dropdown normally lists templates from the published theme. If a template exists only in the draft, preview it in Customize or a development store and defer assignment until available. Never publish just to make a template selectable.

| Template suffix | Intended setup |
| --- | --- |
| about | Page body and optional editorial frames |
| contact | Existing native contact form. Verify the recipient and approved contact details |
| faq, shipping-returns, customer-service | Add rows to the disabled Collapsible content section, then enable it when ready |
| size-guide | Insert verified measurement tables with units in the page editor. Follow Size guide above |
| lookbook, campaigns | Select the optional opening slide, provide media and enable it. Mix portrait, landscape and full-row frames in CAPRI stories. Choose a collection or add a title and a product URL. Use the page menu for an archive |
| privacy, terms | Optional informational pages only. Shopify's official checkout policies live in Settings → Policies. Prefer those native links to avoid duplicate or conflicting legal copy |

Search, cart, password and 404 are automatic Shopify routes. Set the 404 shopping destination in Customize. Do not create replacement pages for these routes. If using an accordion on a page, enter a real question and answer before enabling it.

#### Homepage plan

Keep the black CAPRI cover until approved photography arrives. In **Customize → Home page**, reorder or add the following sections. Do not reset the existing template.

| Order | Section | Suggested setup |
| --- | --- | --- |
| 1 | Header | Centered logo, clear contrast, short navigation |
| 2 | Slideshow | Full screen, 2560 × 1440 desktop and 1440 × 2560 mobile. Use a real destination for each button |
| 3 | CAPRI new arrivals | Choose a curated collection. Four desktop columns, two on phones |
| 4 | CAPRI categories | Two or three linked 1600 × 2000 portraits |
| 5 | CAPRI campaign | One secondary image or video. Enable Hide unconfigured campaign |
| 6 | Featured collection | Use a distinct edit with consistent 4:5 product media |
| 7 | CAPRI brand statement | Approved text only. Hide until written |
| 8 | CAPRI lookbook | Mix 4:5 frames and a 16:9 full-width image |
| 9 | Newsletter | Enable after consent text and the signup workflow are approved |
| 10 | Footer | Service menu, policies, support and social links |

For a smaller first release, use the editor eye icons to hide the second campaign, featured collection and brand statement. Keep only the cover, arrivals, categories, lookbook and service links between header and footer. Empty featured collections and blank story frames stay hidden from visitors. Do not add empty spacer sections.

### 2. Merchant action in Shopify Admin

Admin labels vary with account permissions and Shopify version. Confirm the correct store before editing.

- [ ] **Settings → General**. Replace the remaining default store name, verify legal business name, address, contact details, base currency and time zone. A footer text override does not change account, metadata or notification branding.
- [ ] **Settings → Domains**. Connect and verify the primary domain, redirects, DNS and HTTPS.
- [ ] **Online Store → Themes → Customize**. Upload the approved logo, alternate transparent artwork if needed, favicon and campaign media. Check image focal points, alt text, contrast and mobile crops. Review footer menus, payment icons and account links.
- [ ] **Content → Menus**. Build the main menu below using Shopify resource pickers. Select it in Header and choose dropdown or mega menu. Use one menu for desktop and mobile. Add separate service, search suggestion and archive menus as needed.
- [ ] **Online Store → Pages** and **Settings → Policies**. Prepare support pages and approved shipping, returns, privacy and terms. Confirm contact routing under **Settings → Notifications**. Link official policies from the footer.
- [ ] **Settings → Payments**, **Taxes and duties**, **Shipping and delivery** and **Locations**. Verify provider, payouts, tax registrations, duties, fulfillment locations, package weights, zones, rates and supported destinations. Do not promise delivery based on theme text.
- [ ] **Markets** and **Settings → Languages**. Check country availability, catalog inclusion, domains or subfolders, translated URLs, local pricing, currency support, duties and payment methods. Publish translations only when approved. Translate custom section labels and page content. Enable country and language selectors in Header or Footer. Test each market from discovery to checkout.
- [ ] **Settings → Checkout** and **Customer accounts**. Review logo, brand colors, sign-in method, account destination, order status and guest checkout. The storefront theme does not control hosted checkout or new customer account pages.
- [ ] **Settings → Notifications**. Authenticate the sender domain, check reply-to support, order, fulfillment, refund and account messages.
- [ ] **Online Store → Preferences**, **Settings → Customer privacy** and **Customer events**. Supply a unique homepage title, description and social image (1200 × 630). Review consent by market, analytics, pixels, attribution and email marketing permissions. Avoid duplicate tracking.

Recommended top-level menu and children, only when corresponding destinations are ready:

- Shop All
- New Arrivals
- Clothing → T-shirts, Hoodies, Shorts, Trousers
- Footwear → Shoes, Slides
- Accessories → Hats, Socks, Other accessories
- Lookbook → Current collection, Campaign archive

Use short translated labels and omit empty categories. Use a separate footer menu for About, Contact, FAQ, Size Guide, Shipping and Returns, Customer Service and official policies.

### 3. Requires actual product data

- [ ] **Products → Add product**. Explicitly select **Draft** before saving. Drafts are for internal preparation and are unavailable for normal storefront shopping. **Active** products can be discovered and purchased where published, subject to channel, market and inventory rules. **Unlisted** products are excluded from normal Shopify discovery surfaces but may be available by direct URL. They are not private. Neither an unpublished theme nor an unlisted status isolates a product.
- [ ] Record approved title, Shopify category, product type, description, materials, vendor, color and size options, price and currency, applicable taxes, shipping weight, fulfillment location and stock. Use a unique SKU per variant following a stable style-color-size convention. Verify overselling policy, compare-at prices and barcodes. Do not invent data to fill fields.
- [ ] Add photography and variant-specific images in the order described above. Complete product metafields, select the correct guide and verify measurements. Review the **Search engine listing** title, description and URL handle.
- [ ] **Products → Collections**. Assign products manually or check automation conditions, sorting, market availability and collection campaign crops. Select collections in Customize.
- [ ] **Shopify Search & Discovery → Filters** and **Product recommendations**. Configure applicable size, color, price and availability filters. Select genuine complementary items. Check predictive search, zero results, filtering, sorting, product recommendations and accessible variant state changes.
- [ ] In an isolated development store, verify cart drawer and page totals, discount accuracy, quantity limits, removal, notes, network recovery, accelerated checkout and a test order with approved test payments. Verify notifications, cancellations, refunds and inventory restoration. Never use live payment credentials for a simulated order.

### 4. Requires final launch authorization

- [ ] Review real content at mobile, tablet and desktop widths. Check headings, keyboard and screen-reader navigation, image alt text, zoom, contrast, motion, performance, broken links, structured data and social previews.
- [ ] Obtain sign-off for pricing, inventory, markets, policies, tax, shipping, customer service, privacy and checkout. Confirm test mode will be off for real sales.
- [ ] Record the approved theme revision, backup and rollback plan. Confirm product publication, page assignment and menu timing. Review the PR. Obtain explicit authorization for merge, publication, domain cutover, protection changes and public launch. These are separate actions.
