# Asior Clothing — storefront

Static storefront for asiorclothing.com. This is **not** the manufacturing
landing page / client order form this repo used to be — that project is
gone. This repo is now the Fall 2026 drop storefront: browse, cart,
checkout.

## Team
- Sathvik: founder, strategy
- Ayush: operations

## Architecture

Zero-framework HTML/CSS/JS, deployed on Vercel straight from this repo
(`vercel.json` — `framework: null`). No Next.js, no Shopify Liquid theme:
no `templates/`, `sections/`, `snippets/`, or `.liquid` files exist or
should be searched for. Data and checkout come from Shopify's Storefront
API (public token in `assets/site.js`); email/SMS is Klaviyo's public
Client API. Neither is touched from this repo's admin side — no writes to
Shopify Admin, no Klaviyo campaign edits, ever, from here.

Key pages: `shop.html` (catalog/grid — and the homepage, since `/`
301s to it), `product.html` (PDP, driven by `?id=<handle>`, generated
per-product into `/products/<handle>.html` at build time), `cart.html`,
`lanyard.html` (a standalone product page, outside the generated set).
`archive.html` (every product, sold out included, labelled AVAILABLE /
SOLD OUT), `about.html`, `community.html` (the lookbook — the URL keeps
its old name so existing links don't break, with `/lookbook`
rewriting to it), `contact.html`,
`manufacturing.html`, `account.html` round out the nav. `404.html` is
served by Vercel for any unmatched path; it carries the shared header
and footer but is deliberately absent from the sitemap.

Shared plumbing lives in `assets/site.js`: `shopifyFetch`, image
helpers (`imgTag`/`srcsetFor`), cart mutations
(`addToShopifyCart`/`getOrCreateCart`, which return Shopify's
`checkoutUrl`), Klaviyo helpers, and small localStorage-backed
personalization (`getViewed`/`recordView` for "recently viewed",
`recordSizeChoice`/`preferredSize` for a quiet "your size" hint —
never used to preselect a size for a customer). `assets/drop-countdown.js`
renders the sitewide countdown off a single timestamp.

## FALL_PRODUCTS is the source of truth

`assets/launch-config.js` (`window.ASIOR_LAUNCH`) is the single source of
truth for the drop:
- `FALL_PRODUCTS`: the real Fall pieces (handle + customer-facing name).
  Anything not in this array is not part of the Fall collection — don't
  add products back to it without the founder saying so.
- `PUBLIC_LAUNCH_TIME`: the instant the drop opened. There is no
  `DROP_CLOSE_TIME` and no countdown anywhere on the site; the key was
  removed when the collection stopped having an end date, and nothing
  reads it.
- `FALL_COMMERCE_READY`: whether the full Fall set is live for real
  purchase.
- `EARLY_ACCESS_CODE_SHA`: SHA-256 of the early-access code, a marketing
  gate, not real security (store pages are public URLs regardless).

Never invent product facts — prices, inventory, compare-at pricing,
measurements, sizes, or copy — that aren't actually coming from Shopify
or this config file.

## The quiet redesign (founder, 2026-12-22). Overrides anything below on look

"Way cleaner", "less", "too many things grabbing attention", "the red
doesn't fit", fonts "like how we did it before". So:

- **Colour:** black, off-white, photographs. The oxblood is gone from
  every surface. Do not bring a sale colour back.
- **Type:** the old gate's pair, self-hosted. **Inter Tight** for
  everything read or pressed (`--font`), **Anton** (`.display`,
  `--font-head`) for page titles, row headings and the phone menu,
  Pinyon for the signature only. UI is sentence case with no tracking;
  only Anton is set in capitals. The "system Helvetica" and "labels all
  caps" rules under Brand and design are retired.
- **Homepage, five sections:** hero, Fall (4), Bundles, Lookbook, More
  from Asior (4). The category tiles, waitlist band, story, campaign
  band and leopard strip are gone. Adding a sixth means removing one.
- **One gutter:** `--page-pad` on desktop for header, hero, rows, grids
  and footer; 16px on a phone.
- **Sale, said once per place:** the bar (with the clock, not rotating
  while the sale runs), the hero, struck prices, and one muted clock
  line by checkout. One small off-white "Christmas sale" chip on product
  tiles, bundles and the first product photo (asked for the same day,
  `saleTagHTML`); no percentage tag, no clock on the product page.
  The clock shows days and hours until the last day, then seconds.
  `data-sale` / `data-sale-over` still swap everything at `END`.
- **Bundles are shoppable.** `ASIOR_SALE.PAIRS` in `promo-config.js`.
  `bundlesHTML()` in `build.js` writes the tiles (home and sale page);
  `renderSalePairs` / `openBundle` in `site.js` keep prices live, drop a
  sold-out pair and open the size picker. Both pieces go in as **one**
  `cartLinesAdd` (`addLinesToCart`), so a bundle is never half added. A
  size is never preselected. The product page lists its bundles under
  Buy it now (`renderPdPairs`). The discount is Shopify's own automatic
  one; all six totals matched real carts on 2026-12-22. Those four
  "Pair:" discounts have **no end date** in Shopify, while the site
  stops showing them at `END`.
- **Every pair is $1 off since 2026-12-22 afternoon** (was $3 and $2;
  founder: they were too cheap). A pair clears $50, so shipping is free
  and the label is ours. Unit costs are in Shopify from the 2026-08-06
  invoice (ASR Shorts 26, JAG Shorts 24, Holes 22, Polo 19, JAG Sweats
  29). Never cut a pair further without checking against those.
- **Bundle photos are flat lays**, never worn shots: `ASIOR_SALE.PHOTOS`
  and `images/bundles/`. The polo's is its flat lay with the Holes Tee
  under it retouched out; the Lotus tee has none yet and uses a close
  crop of its back print.
- **Motion:** headline lines rise on load; the hero and lookbook drift
  with scroll (`data-drift`, `wireDrift`); photographs uncover from the
  foot as they arrive; a bundle's two photographs slide together and the
  plus lands on the seam; pages cross-fade. All off under reduced
  motion. A card redrawn with live prices does not animate twice
  (`keepSeen`). This replaces the "four ambient effects" list.
- **Words** (founder, same day): no "Fall", "Fall 2026", "limited run" or
  "small batches" anywhere a shopper can read. The homepage tab is "Asior
  Clothing"; the Fall row and collection are called "Latest drop" (code
  names, handles and the `/collections/fall-collection.html` URL keep
  "fall"). Copy is short and plain, the way Sathvik types: no slogans
  ("a point of view, worn your way" is gone), no "stay connected", no
  em dashes. Consent and policy text is legal wording, not voice.
- The cookie notice is one slim line at z-index 55, under the bag, menu
  and dialogs: it must never cover Checkout.

## State as of 2026-12-06: Black Friday is over, and so is ASIORTEN

Read back from Shopify Admin on 2026-12-06. This overrides anything
below that describes a live sale or a live code.

- **Every Black Friday discount is EXPIRED** (10% Public, ASIORLIST,
  EXTRA10, free lanyard, lanyards 40% off; all ended 2026-12-01). So is
  "Any 2 pieces 15% off".
- **ASIORTEN is EXPIRED too** (endsAt 2026-12-01). The site names **no
  discount code** now. `ASIOR_OFFERS.CODE` in `promo-config.js` is the
  one switch: null = no code anywhere (PDP trustline, cart, footer
  signup); `{ CODE, PERCENT }` = that code, named everywhere, once it
  is live in Shopify again. `Asior.liveCode()` reads it.
- **Removed from the site:** the sale engine in `site.js` (markdowns,
  clocks, marquee, ribbons, free-lanyard button, `BFCM_WINDOW`), the
  homepage BLACK FRIDAY EXCLUSIVES row, the Black Friday nav link and
  both BF collection pages, the popup's sale mode, and `/extra10`
  (now a 302 to `/`, as are `/collections/black-friday-*`).
- **The gate is OFF** (`GATE.ON: false`, `MEMBER_OFFER: null`,
  countdown empty). It existed for the drop.
- Black JAG Sweats, ASR Sweats and JAG Set are DRAFT in Shopify and
  out of every config list.
- Still true: free US shipping at $50 (delivery profile read back
  2026-12-06).
- **Stock counts:** the public Storefront token returns
  `quantityAvailable: null` for every variant, so "N left" and LOW STOCK
  never render. The fix is in Shopify Admin: give the Headless
  storefront's token the `unauthenticated_read_product_inventory`
  scope. Sold-out state (`availableForSale`) syncs fine.
- Checkout already exits to `checkout.asiorclothing.com` (Storefront
  `checkoutUrl`, observed 2026-12-06). The "Checkout domain, known gap"
  section below is out of date.

## Discounts

One live code: **ASIORTEN, 10% off, once per customer, no expiry.** It is
the only code the site may mention. Any other discount copy is a bug —
including "5% off", a welcome-signup percentage, or "subscriber
pricing". None of those exist in Shopify.

Two more real offers exist, both set up in Shopify on 2026-10-26 at the
founder's direction to sell through the current stock:

- **Free US shipping at $50** ($99, then $75, then $50). Domestic zone,
  `Free shipping`, $0.00, condition `TOTAL_PRICE >= 50.00`.
  `FREE_THRESHOLD` in `promo-config.js` mirrors it. Shopify is the
  source of truth for this number: when it moves there it moves in
  that one constant and nowhere else. It drifted once — the rate was
  lowered to $50 in Shopify while this repo still said 75, so for a
  while every surface told shoppers they needed $25 more than they
  did. Read it back from the delivery profile rather than trusting
  this line.
  During the scheduled BFCM automatic 20% sale (Nov 27, 2026 2:00 PM CT
  through Nov 30 11:59 PM CT), the storefront threshold is $62.50 before
  discount so Shopify's post-discount $50 shipping rule remains accurate.
- **Any 2 pieces 15% off**, a Shopify automatic discount
  (`DiscountAutomaticNode/1570203828441`), 15% off the order at a
  minimum quantity of 2, no code. Read back from the discount node on
  2026-10-26: `minimumRequirement` is a **quantity** of 2 (units in the
  cart, not distinct line items) and `combinesWith` is
  `{ orderDiscounts: false, productDiscounts: false, shippingDiscounts:
  true }`. So it does **not** stack with ASIORTEN, and it **does** stack
  with free shipping. Never imply it stacks with the code; never imply
  taking it costs the free shipping either.
  `window.ASIOR_OFFERS.MULTI_BUY` in `promo-config.js` mirrors it; set it
  to null the day the discount ends and every mention disappears.

Neither is a code, so ASIORTEN is still the only code the site names.

Where the 2-piece offer appears, and in what words. One helper,
`multiBuyOfferLine(qty)` in `assets/site.js`, produces the only
sentence: "Add any second piece for 15% off" below the minimum and
"15% off applied at checkout" at or above it. It is used by the
product page, under Add to bag, and by the cart drawer, under the
free-shipping bar. The quantity is the real cart quantity, cached by
`renderCartCount` and announced on the `asior:cartqty` event, never a
count kept separately. At exactly one item the drawer also offers up
to two real pieces to be the second one, labelled "Pair it with": live
catalogue, live `quantityAvailable`, nothing drawn if either fetch
fails, nothing drawn for a product whose size does not name one
variant (it could not be added from the drawer), and adding goes
through `addToShopifyCart` like every other add. No badge on any grid
card. All of it is gated on `MULTI_BUY`.

While that automatic discount is live, ASIORTEN steps aside rather than
sitting beside it: the product page's trustline drops the code, and the
cart page and the announcement bar both say the code does not combine
with the 2-piece offer. During the scheduled BFCM window, storefront
promotion copy also hides ASIORTEN. This is display-only; Shopify still
accepts the code if a shopper enters it. Two offers stated side by side with nothing
said add up to 25% in a shopper's head. The wording names the 2-piece
offer specifically and does not say "one offer per order", which was
the earlier phrasing and is wrong: free shipping stacks with both.

Discount *amounts* are never computed here. Shopify rounds per line
(3 x $42.99 at 10% is 3 x $4.29 = $12.87, not $12.897), so the figure
shown must come from the Storefront cart's `discountAllocations` /
`discountCodes` or it will disagree with checkout.

## Sold-out capture goes to the Email List

There is **no back-in-stock flow in Klaviyo** on this account. 18 flows
exist and none is on that trigger, checked 2026-10-26 — and the Fall
pieces are not being restocked, so there is nothing for one to announce.
The site used to post sold-out signups to
`/client/back-in-stock-subscriptions/` and tell the shopper "we'll email
you the moment it's back". Nothing could ever send that mail, so every
one of those signups went nowhere.

What a sold-out size or a sold-out product offers instead is **"get
first access to the next drop"**, subscribing to the same **Email List**
(`KLAVIYO_EMAIL_LIST_ID`, `TFEDaD`) the footer signup feeds. The Email
Welcome Series flow on that list is live, so the signup is answered.
`klaviyoNextDropSignup(email, meta)` in `assets/site.js` owns it; it is
the only sold-out capture, on the product page and in quick view alike.
Because it is the same list and the same real marketing consent as the
footer, every form calling it carries the footer's consent sentence
verbatim.

Do not reintroduce back-in-stock wording — "email me when it's back",
"notify me when this is back", a restock alert — unless a
back-in-stock flow actually exists in Klaviyo and is Live. "Notify me"
on a `NEXT_DROP` COMING card is a different thing and is fine: it goes
to the early-access list and that mail does get sent.

## Data sources

Everything the site states about a product or an order comes from one of
these. Nothing else is a source, and nothing may be written from memory.

**Shopify product metafields** (storefront PUBLIC_READ, created 2026-10-05):
- `custom.fit_notes` (multi-line text) — the fit sentence above the size
  picker. Filled for the Polo and both shorts; empty elsewhere.
- `custom.size_chart` (JSON) —
  `{"unit":"in","columns":["Chest","Length"],"rows":{"S":[20,27]}}`.
  Empty everywhere as of this writing; the founder measures. Render the
  table only when it parses, and drop the "How to Measure" accordion
  when it does not.
- `custom.model_info`, `custom.fabric_care` (text) — empty; render only
  when set.
- `reviews.rating` / `reviews.rating_count` — real Judge.me numbers
  (four reviews in total). **The site does not render ratings in any
  form**, and these fields are not read. Not stars, not a numeric
  average, not a review count, not "rated by N people" — nowhere, on
  any page. Four reviews is not a sample anyone should be shown an
  average of, and a partial display was the standing FTC risk (showing
  some and not the 1.0). Removing them entirely settles both. If this
  is ever reversed, every review shows, including the 1.0.
- Do **not** render `shopify.fabric` or the other `shopify.*` taxonomy
  values. Those are Shopify's auto-suggestions, not verified facts.

**Shipping** (read back from the Shopify delivery profile 2026-10-23)
lives in `assets/promo-config.js`:
- US domestic is **live USPS carrier-calculated**, not a flat rate. The
  shopper's real rate is computed at checkout from their address, with
  a 15% handling adjustment on top. The site must therefore not quote a
  single US price; it says shipping is calculated at checkout.
- **Free shipping over $50**, active, condition `TOTAL_PRICE >= 50.00`
  (read back from the live delivery profile 2026-11-09; $99 on
  2026-10-22, $75 on 2026-10-26, $50 by 2026-11-09).
  This is the one shipping figure the site states outright.
- The old flat rates still exist as `(backup)` methods behind USPS, now
  $10.90/$19.90 Standard and $12.90/$34.90 Economy. They are a fallback
  if the carrier API fails, not the advertised price. The $4.90 / $6.90
  / $9.90 figures this file used to list are gone. `shipping-policy.html`
  was still publishing that retired rate card as the live one until
  2026-10-26; it now says the US charge is calculated at checkout and
  states only the $50 threshold.
- International: USPS, DHL Express, DHL eCommerce and FedEx, all
  carrier-calculated and shown at checkout.
- Dispatch 1–2 business days. That is handling time, not delivery. It
  is stated on `shipping-policy.html` and nowhere else.
- Sathvik confirmed US and international shipping on 2026-10-11. The
  public policy says international destinations and rates are shown at
  checkout; it does not claim a country count. The Shopify Admin policy
  still needs to be synchronized with `shipping-policy.html` so the
  checkout footer agrees.

**Support email** is one address site-wide, from `SUPPORT_EMAIL` in
`scripts/build.js`. It is Shopify's contact address. Do not switch it to
`hello@` until someone confirms that inbox is read.

**Returns policy:** the storefront policy at `/refund-policy.html` says
fit or order issues are reviewed case by case; replacements are usually
the first solution, and refunds may be agreed by email. Sathvik
confirmed this on 2026-10-11. The matching Shopify Admin policy still
needs to be synchronized before checkout displays it.
`RETURNS_POLICY_PUBLISHED` in `assets/promo-config.js` controls the
matching PDP/quick-view sentence. Do not add a return window or promise
a specific refund timeline without confirmation.

## Attribution

The numbers that started this, read back 2026-11-14: Instagram's own
dashboard counted **75 bio-link clicks**; Shopify Analytics reported
**50 sessions in 30 days and attributed 100% of them to `direct`**,
zero to social. Klaviyo's Active on Site showed 5, which counts known
profiles only. None of those figures was broken. Instagram's in-app
browser sends **no `Referer`** to an external site, and the bio link
carried **no UTM tags**, so every one of those visitors arrived looking
exactly like somebody who typed the domain in.

**Three tiers, strongest first**, in `getUTMParams()` in
`assets/site.js`:

1. **Tagged** — UTM or click-id params on the URL (`utm_source`,
   `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `ttclid`,
   `fbclid`, `gclid`). Measured.
2. **Inferred** — `inferTouch()`. The in-app browser from the
   User-Agent first, then the referrer's hostname.
3. **Nothing**, which is what a typed URL or a bookmark honestly looks
   like. No touch is invented for it.

Every inferred touch is stamped `asior_attr: 'inferred-app'` or
`'inferred-referrer'`, and a tagged one `'tagged'`. **That stamp is not
decoration.** A derived source reported as a measured one is how an
analytics number becomes a lie, and this value is what lets the founder
tell "Instagram, because the link said so" from "Instagram, because the
browser looked like it" on a Shopify order.

**A guess never outranks a fact, and a fact never outranks an earlier
fact.** First touch wins, so a creator who found the customer is not
displaced by the branded search that customer ran a week later — but a
stored *inference* is replaced by a real tagged arrival, because
otherwise an inferred `instagram` would sit in front of a real
`utm_content` naming which post it was. Both halves have tests.

**Instagram is tested before Facebook and the order is load-bearing.**
Instagram's UA contains `FBAN`/`FBAV` — it is a Meta app — so testing
Facebook first attributes every Instagram visitor to Facebook.

**Where it goes.** Two destinations, both already plumbed:

- **The Shopify order**, via `cartAttributes()`, which rides
  `getUTMParams()` and so needed no change. Attributes ride through
  checkout and land on the order in Shopify Admin, which is where
  revenue is actually reconciled. `createCart` retries without
  attributes if the API rejects them — attribution never costs a sale.
- **A countable visit**, via `trackArrival()`: one Klaviyo `Site Visit`
  event per **session**, carrying `source`, `medium`, `attribution` and
  `landing_page`, on the anonymous id. Once per session and not once per
  page, because 22 pages of browsing is one visit and counting page
  views here would inflate the figure in exactly the direction that
  flatters us. A browser that refuses `sessionStorage` is skipped
  entirely: a visitor who cannot be deduplicated is better uncounted
  than counted 22 times.

**Shopify's session analytics will keep saying `direct` whatever we
infer, and that is not a bug to chase.** A headless storefront does not
fire Shopify's own session beacon; Shopify's attribution comes from the
checkout, not from a page view. The order is fixed, the visit is counted
in Klaviyo, and the session number in Shopify Analytics is simply not
the instrument for this question. Do not add a hand-rolled monorail
beacon to try to move it.

**Two things only the founder can do**, and the inference is a floor
under them rather than a replacement:

- **Tag the Instagram bio link.** `?utm_source=instagram&utm_medium=bio`
  plus a `utm_content` per post turns tier 2 into tier 1 and is the only
  way to tell one post from another.
- **Enable Vercel Web Analytics** in the Vercel dashboard. The script is
  already shipped from `HEAD_SHARED`; it counts anonymous page views with
  referrers and needs no profile.

Nothing here probes or fingerprints. The UA string is read, and nothing
is stored that the visitor did not arrive with. `h/track.js` is the
suite — 50 assertions over real Instagram, TikTok, Facebook and Snapchat
webview UA strings, the referrer table, internal navigation, the
tier ordering, the single-count rule, and the buy path with storage
refused.

## Brand and design

The site should read as a small real label run by a person. Research
basis: Peace in War, Corteiz, Eric Emanuel, Online Ceramics, Hellstar,
Madhappy, Aime Leon Dore, Cole Buxton, Represent, Stray Rats.

**Never ship any of these.** `scripts/check-slop.js` greps the built HTML
and fails on a hit, so this list is enforced rather than remembered:

- The phrases "elevate your style", "discover our collection", "crafted
  with passion", "timeless", "join the movement", "unleash", "premium
  quality", "why choose us", "our mission".
- Three-icon feature rows (Quality / Shipping / Secure checkout).
  Testimonial carousels. "As seen in" strips.
- Gradient or blurred-blob heroes, glassmorphism, floating 3D mockups,
  emoji bullets, rounded cards everywhere.
- Load-time discount popups. Fake timers. "X people viewing". Any stock
  count not from live Shopify data.
- Ratings of any kind — stars, numeric averages, review counts.
- AI-generated product or model images. Real photos only.

**Palette:** black page, off-white type. `--bg #0B0B0C`,
`--ink #E8E8EA`, `--muted #9A9AA0` (7.0:1), tiles on
`--surface #161618`, chrome hover `--surface-hi #1E1E21`, inactive tabs
`--panel-bg #141416`, hairlines `--line #26262A`, control boundaries
`--field-line #6C6C73` (3.4:1). The primary action inverts: off-white
fill, near-black caps, square. The announcement bar is `#141416` with
off-white caps. No other colour except the product photographs
themselves.

Black theme, founder's decision 2026-10-26. The white palette from
2026-10-25 is retired. `scripts/check-slop.js` fails the build if
`--bg` in `assets/site.css` is a light value (relative luminance
0.1 or more), so a flip back to white cannot land by accident — if it
is ever reversed on purpose, that guard changes in the same commit.
Body text clears 4.5:1 on `#0B0B0C` and control boundaries clear 3:1.

**Not pure white on pure black.** Helvetica at 14px blooms in that
pairing, which is why the page is a near-black and the type an
off-white, and why small text takes a weight step rather than more
size.

The site went white on 2026-10-25 to match the reference UI and back
to black on 2026-10-26, both at the founder's direction. The
reference's structure stays; its background does not. Any rule that
hardcodes a colour instead of reading a token is a bug, not a style —
that is what made each flip a day's work rather than a token change,
and the leftovers that had to be hunted both times were
`theme-color` metas, hero gradients and the card's touch control.

**Type:** the system Helvetica stack, no webfont for the interface
(`Helvetica, 'Helvetica Neue', Arial, sans-serif`). Body 14px/400. The
only loaded face is Pinyon Script, and it draws the Asior signature
and nothing else. Nav and labels all caps; product copy sentence case.
Square corners (`--input-radius: 0`), 1px rules instead of cards,
photos edge to edge on mobile.

**The card.** One definition, used by every grid — home, shop,
collection, archive, related, search. 4:5 image on `--surface`,
`object-fit: cover`. Title 14px/500 at normal tracking and **not**
uppercased in CSS — product names are already typed in caps where they
belong in the Shopify data, and transforming here shouts the ones that
are not. Price 14px/400 in `--muted` under it; both left-aligned under
the photograph's left edge.

**The caption is defined once.** `.product-title` and `.product-price`
were declared in three separate places in `site.css`, all at equal
specificity, so the winner was decided per property by document order
and editing any one of them moved only some of the spacing. That is
how the price ended up 3px under its name while the name sat 10px
under the photograph. One block now, and the two stale copies are
gone — if you are about to add a fourth, edit the canonical one.

**Document order is not a cascade.** The same trap caught the product
page twice more, and both are fixed. `.site-header` carries
`min-height: var(--header-h-ref)`, so the mobile block's `height:
64px` never won — min-height beats height — and every phone page
shipped an 85px header. The phone breakpoint now sets the token
instead, which is also what keeps the hero's negative margin and
`scroll-padding-top` in step. And `product.html`'s phone rhythm block
sat *before* the components it overrode, so half of it was dead at
equal specificity; it now lives at the end of that stylesheet and
says so. An override belongs after what it overrides, or it belongs
in the token.

**The phone first screen is a contract.** On a 390×844 phone, a
product page shows the photograph, name, price, model-fit line, size
row, Add to bag and the ASIORTEN line with nothing scrolled. The two
offer lines sit *between* Add to bag and Buy it now — Buy it now
skips the cart, so that is the last place a shopper taking the
express route can read them. Anything added to the buy panel is
measured against that screen before it ships.

**The title is clamped to one line** (`-webkit-line-clamp: 1`,
`min-height: 1.35em`), 10px under the photograph with the price 5px
under it. The clamp is what keeps every price in a row on the same
baseline: a name that wraps pushes its own price down, and on a phone
exactly one name does. Reserving two lines fixes the alignment too,
but leaves a blank line under the ten names that do not wrap and the
price reads as orphaned. The one cost is that "Helia Pendant & Chain,
Silver" shows an ellipsis on a phone card and nowhere else; the full
text stays in the DOM for the accessible name. A `+` circle bottom-right of the image
reveals the size row. Badges are small black boxes with white caps,
top-left. Sold-out products stay in the grid with their badge.

4:5 is the founder's call and it costs crop: the catalogue is shot
from 0.56 to 0.80, so the polo, holes tee, crewneck and pendant lose
about 17% of their height to the frame and the shorts and lanyard
about 30%. The reference can use 4:5 because every one of their tiles
is a product-only shot framed for it. A product-only shoot is the real
fix.

**The header.** One row at every width: nav left, Asior wordmark
centred, market / search / cart right. Transparent with white text
over a hero photograph, solid with off-white text once scrolled or on
any page without one.

The nav panel lives inside `<header>`, which is positioned and so
opens its own stacking context: a panel `z-index` is scoped to the
header, not the page. The scrim is appended to `<body>`, so it
outranks the whole header unless `body.nav-open .site-header` lifts
it. That is not a detail — getting it wrong made the mobile menu
completely untappable, and nothing about it looks broken in a
screenshot. A search icon opens a panel from the top of
the page — `wireSearch()` in `assets/site.js`, on every page, with the
catalogue fetched on first open and never before.

**The hero.** One full-bleed landscape photograph, close to the first
screen's height, with a single CTA near the bottom. A scrim at the top
for the header and a short one at the bottom for the CTA, and no fade
into the page: on white it washed the photograph out, and on black it
is not needed. The homepage hero is one full-bleed
photograph (the four-model group shot), not a split; the founder asked
for that on 2026-10-24. Desktop header is one row from 1180px up: nav
left, wordmark centred, market and bag right.

**Motion.** Split in two, and all of it off under
`prefers-reduced-motion`.

*Four ambient effects, and nothing else.* These are the only things
that move without being asked to. Do not add a fifth.

- Hero settle-zoom on load.
- Reveal on scroll: anything with `data-reveal`, and every `.product`
  card, starts faded out and 18px down (10px for the full-bleed bands)
  and settles as it comes within a screen, staggered by column.
- Card hover: the second photograph fades in with a slight zoom.
- Drawer and panel slides at 220ms (cart drawer, search panel).

*Response motion*, added 2026-11-07 when the founder asked the site to
feel expensive. It answers a hover, a press, a focus or a cart change
and never starts on its own, which is the distinction that matters:
more ambient animation reads as a template, a page that answers you
reads as built. It lives in one block at the end of `assets/site.css`.

- A press on every control, same gesture, same 90ms.
- The nav underline draws from the left; the wordmark signs itself
  with a slower stroke of the same hairline.
- The bag badge bumps once when something is added — and only when
  something is added. `renderCartCount(n, announce)` takes an explicit
  second argument for exactly this, because the count also rises on
  every page load for a returning shopper.
- The focus ring arrives rather than appearing.

**The four easing curves are four different curves.** `--ease-out`,
`--ease-in`, `--ease-inout` and `--ease-img` all held the same
`cubic-bezier(0, 0, .3, 1)`, so a panel arriving, a panel leaving, a
hover and a photograph cross-fading all moved with one gesture. That
is what made the site read as flat in motion however many transitions
it had. Each now does its own job and the tokens say which. Keep them
distinct.

The reveal lives in one place: `wireReveal()` in `assets/site.js` and
the `.js-reveal` block in `assets/site.css`. The hidden state is
applied only once a working `IntersectionObserver` exists, by putting
`.js-reveal` on `<html>` from JS, so no-JS and reduced-motion visitors
are never shown a blank page. Pages must not add `.in` to cards
themselves — call `Asior.observeReveal(grid)` after a re-render
instead, or the animation never plays.

**Stock signals.** Every number is Shopify's own `quantityAvailable`,
fetched live in its own request — never added to `PRODUCT_CARD_FIELDS`,
because mixing it into the catalogue query broke live images and
pricing across browsers earlier this launch. `fetchStock()` in
`assets/site.js` owns it, and everything fails silent: no data means
no line and no badge, never a safe-looking default.

- "N left" on a size at 3 or fewer, on the product page's size boxes
  and on the card's size row. Only where one option names exactly one
  variant: on a Color + Size product a size spans several colours, so
  no single count is true of the box and none is shown.
- "Only N left in {size}" under the price at 3 or fewer.
- `LOW STOCK` badge when a product's total is 5 or fewer and it is
  still buyable. `SOLD OUT` comes from `availableForSale`, never from
  quantity: the JAG Lanyard sits at −5 with `availableForSale: true`,
  so a quantity rule would mark a buyable product sold out.

**`NEW_HANDLES`** in `launch-config.js` — handles the founder wants
badged NEW, empty by default, empty means no badge. A list rather than
a date rule because no date works: every Active product's `createdAt`
predates `PUBLIC_LAUNCH_TIME`.

**`NEXT_DROP`** in `launch-config.js` — `{ name, opensAt, handles }`,
empty by default. While it is empty **none of the drop UI renders**: no
countdown, no COMING cards, no timer. A countdown with no real date is
the fake-urgency dark pattern this file bans and the FTC treats as
deceptive. Fill all three and the site does the rest by itself: a
countdown in the announcement bar and under the hero, those handles as
COMING cards with a Notify Me field wired to the existing early-access
list, and an automatic switch to normal buyable cards at `opensAt`
with no deploy. Clear it back to the empty shape afterwards.

**The homepage CTA follows what there is to do.** Shop normally; "Get
early access" when a drop is configured and unopened, or when live
`availableForSale` says two thirds or more of the catalogue is gone.

**Voice:** short, texted rather than written. Lowercase is fine in body
copy. "nothing in here yet." not "Your cart is currently empty."

**Easter eggs.** Two, added 2026-11-07, both in `wireDelight()` in
`assets/site.js`: typing `asior` anywhere outside a form field reveals
a one-line note pointing at the lookbook, and a message is written to
the console. The rules they follow are the ones any further egg must
follow too — nothing fires on load (a greeting is a popup with a
better name, and CLAUDE.md bans load-time popups), nothing claims a
code, discount, stock level or date, nothing touches the cart or
checkout, and nothing steals focus or blocks a tap. ASIORTEN is the
only code the site may name and it is already public, so there is
nothing for an egg to "unlock" — a hidden offer would be a fake one.

**Sold out stays visible.** A sold-out product or size is left in the
grid with its label. It reads as proof that things sell, which is why
Corteiz and Hellstar do it, and hiding it throws that away.

**AI-generated imagery.** `isGeneratedImage()` in `scripts/build.js`
detects generator filenames (Firefly, Midjourney, DALL-E, Stable
Diffusion, "GeminiFlash", `nano-banana`). Such an image is never the
grid tile, the OG image or the first PDP frame; a real photograph is
promoted ahead of it. Kova's Shopify `featuredImage` is a Firefly render
as of 2026-10-06 and is demoted this way. It is not deleted — that is
the founder's call in Shopify Admin.

## DROP ACCESS

An entry overlay and a product drawer, plus `/drop.html`, a reusable
campaign page. Configured entirely by `assets/drop-config.js`
(`window.ASIOR_DROP`); `assets/drop-access.js` reads it and decides.
Both are loaded, deferred, on all 22 pages from `HEAD_SHARED`.

**The overlay is never a lock.** Escape, the scrim, the close button
and "Continue shopping" all close it, and every card either adds to
the real Shopify cart or links to the real product page. There is no
configuration of it that puts a wall in front of the catalogue, and
`NEVER_ON` plus a live cart-quantity check keep it away from anyone
who has started buying. A waitlist that costs a sale is worse than no
waitlist.

### Drop day, 2026-11-27: a signup is not a key. This overrides anything below it.

Ayush signed up on the gate with his own details and was let straight
into the store, so "early access" was worth nothing. At his request,
relayed by the founder:

- **Signing up opens nothing.** It joins `TFEDaD`, says so, hides the
  form, and leaves the gate up with the clock running.
  `asior_gate_opened_at` is **no longer read** by `opened()`, so
  everyone who signed up on an earlier build is gated again.
  `asior_gate_dismissed` counts only while `DISMISSIBLE` is true. On a
  Klaviyo failure the visitor is asked to retry; `FAIL_OPEN_ON_ERROR`
  is no longer read, because there is no door for it to hold open.
- **The password is the early-access door, and it is on the screen**:
  a box labelled "have a password?" directly under the clock. This
  reverses the hidden-behind-the-mark rule further down, on purpose.
  The mark still focuses it. Matching is case-insensitive (the hash is
  of the lowercased word). It is **not ASIORLIST**, so a leaked
  password costs early entry and no margin. The plaintext is no longer
  written anywhere in this repo; the founder and Ayush hold it. The
  old staff code was retired with it.
- **The clock and the wall are at 20:00Z (2:00 PM CT)**, the public
  10% tier's `startsAt`. The list gets in at 1:30 with the password,
  when ASIORLIST starts. The "30-minute head start" paragraph under
  Black Friday below is superseded: the head start is now the
  password, not an early clock.
- **Email OR phone.** `SMS.EITHER: true`, `SMS.REQUIRED: false`. A
  valid email, a valid number, or both. Each field keeps its own
  consent beside it, unchanged. The "SMS field is REQUIRED" section
  below is superseded. No word between the two fields (the founder
  took the "or" off), and on a phone the boxes are 54px tall with more
  air around the consent paragraph.

Still a velvet rope, not security: the hash is public and curl walks
past. Assume the password leaks; for 30 minutes that is acceptable.

**The gate is a wall again, until the drop.** Three calls in nine
days — wall on 11-14, dismissible on 11-21, wall again on 11-22 —
and it is the founder's to make. `DISMISSIBLE: false`: no close
control, no Escape, no backdrop click, and the signup is the only
way through. `true` restores the exit and nothing else needs
undoing.

**It is not a permanent wall, and that is what makes it
defensible.** `OPEN_AT` lifts it by itself, defaulting to
`COUNTDOWN.TO` — the Shopify discount's own `startsAt`. The clock
the visitor is watching and the instant the wall comes down are
therefore the same timestamp by construction and cannot drift, so
the gate can never sit at 00:00:00:00 in front of a sale that has
already started. Past that moment the gate is never built: the shop
is revealed exactly as if `GATE.ON` were false, with no deploy and
nobody awake at 2pm CT.

An empty or unparseable value means no automatic opening. **A date
that will not parse must never read as "open now"** — that would
turn a typo into an unlocked storefront. `lock.js` tests a minute
either side of the drop, deep into the sale, and the typo case.

One consequence worth knowing: `COUNTDOWN.LIVE` is unreachable with
the shipped config, because the gate lifts at the same instant the
live line would appear. It is not dead code — it shows when `OPEN_AT`
is deliberately set later than the sale starts — and `known.js`
covers both.

**What it was, and still is structurally:**
`assets/drop-gate.js` plus `GATE` in `drop-config.js` — a full-screen
entry screen on every storefront page, where joining the Email list
is the way to the member discount. The founder asked for it on 2026-11-14, after being told
in those words that it reverses their own earlier instruction not to
password-protect the live storefront and that it stops new visitors
buying Fall stock while the $50 free-shipping and 2-piece offers are
running to clear that stock. They chose it anyway and chose email as
the only door. **Do not "fix" it back to a dismissible overlay** —
that is the thing they asked to change. `GATE.ON: false` is the one
flag that turns it off, and nothing else needs undoing.

It is a second file from the overlay on purpose: the overlay must
never block a sale, the gate is a wall by definition, and one file
holding both is one flag away from turning the overlay into a wall by
accident.

**It is not security, and nobody may be told it is.** The check runs
in a browser on pages that are public URLs underneath it. No
JavaScript, or `curl`, or reading `drop-gate.js` walks straight past,
and Google indexes every product page exactly as before. It makes a
first-time human visitor join the list before they see the clothes.
That is all it does and all it may be described as doing.

**The access code is how we get in, and it is the same kind of
nothing.** `asior30`, stored in `GATE.PASS_SHA` as a SHA-256 the
same way `EARLY_ACCESS_CODE_SHA` always was. `?key=asior30` on any
URL opens the gate and strips itself out of the address bar with
`history.replaceState`, so the link is not left sitting in a
screenshot or a browser history somebody else reads.

**The other way in is the Asior mark**, asked for on 2026-11-27.
Pressing the wordmark reveals a `type=password` box; **nothing on
the screen says the box is there**, which is the point. There was a
folded "Have a code?" line under the fine print for a day and it
told every shopper that the wall had a way round it. The mark is
the better door because it is invisible to somebody who does not
already know, and it is what the mark was always for — its
accessible name has read "members' entrance" since the form lived
behind it. `PASS_LABEL` is the box's accessible name now, not a
line of copy. Do not put the visible line back.

The box is `hidden`, not folded, so there is no phantom summary in
the tab ring — `trap()` filters on `offsetParent`, so the field
joins the Tab cycle when shown and is absent before. `.gate-pass
[hidden]` is `display: none !important` on purpose: a later
`display` rule on `.gate-pass` would otherwise put the box on
screen for everyone, which is the one thing it must never do.
**Escape closes the box and never the gate**, clearing what was
typed and returning focus to the mark — the same rule the signup
sheet followed, because a thing you can open with no keyboard way
out is a trap in the accessibility sense, where the gate itself is
one by design. With no code configured the mark falls back to
focusing the email field, so it is never a button that does
nothing. It is **not a password and not security** — the hash is in a
file anyone can fetch and the pages behind it are public URLs. It
exists so the founder and Ayush can see their own storefront while
it is walled, and it may be described as nothing more than that.

It is deliberately **not a signup**: `submitPass()` calls no Klaviyo
endpoint, stores no address, and fires neither `Gate Unlocked` nor
`Gate Dismissed`, so using it cannot inflate the one number the gate
exists to produce. It gets its own storage key,
`asior_gate_pass`, for the same reason — `opened()` honours all
three keys, but which one let you in stays readable. A missing
`crypto.subtle` means **no bypass**, never an open door, which is
the `OPEN_AT` rule applied to the other input: a case the code
cannot evaluate resolves to locked. `pass.js` is the suite, 55
assertions, and it checks that no line on the screen mentions a
code, that Enter in the box submits the code rather than the
signup above it, and that the non-code visitor still meets a wall
with Escape dead and the number required.

**Three things keep the gate from being an outage**, and all three
have to stay:

- **The watchdog.** The inline bootstrap in `HEAD_SHARED` hides
  `<body>` before the storefront paints, so there is no flash of the
  shop. If `drop-gate.js` then fails to load or throws, nothing else
  would ever unhide it and the whole site is a blank page. The same
  inline script schedules its own unconditional reveal at 4s. A
  broken gate shows the shop; it never shows nothing.
- **`FAIL_OPEN_ON_ERROR`.** Email is the only way in, so Klaviyo
  being down is Asior being down. True admits a visitor whose
  submission genuinely failed to reach Klaviyo — after a real address
  and a real failure. It is a fuse, not a loophole.
- **`ALWAYS_OPEN`.** The privacy, terms, refund and shipping policies
  and `404.html` are never gated. A privacy policy behind an
  email-capture wall is self-defeating, and Shopify's checkout footer
  links to those four from a domain the gate cannot reach.

**One boolean, two places, guarded.** The bootstrap runs before the
deferred config, so `build.js` stamps `GATE.ON` into the head of
every page and `check-slop.js` fails the build if any built page
disagrees with `drop-config.js`. Never hand-edit the stamped value —
run the build.

**The gate's look is the old drop gate, brought back.** On
2026-11-14 the founder asked for the locker from the very start of
the project. It was still in the repo: `video/gate.mp4`, its WebM and
its poster were committed and had a `Cache-Control` rule in
`vercel.json`, referenced by nothing since the old `index.html` gate
was retired; `fonts/inter-tight-var-latin.woff2` was still in
`fonts/`. Anton and Courier Prime were restored from `742d53b`, the
commit that shipped it. The design is that one: the panther film,
the Anton wordmark, Courier Prime for the small system lines, Inter
Tight for everything else, bracket links in the foot, the staged
rise.

**The three faces are self-hosted and that is deliberate.** While
the gate is up it IS the site, so its first paint is the whole first
impression, and a `fonts.googleapis.com` link puts a DNS lookup, a
TLS handshake and a third-party stylesheet in front of it — then a
second host for the files. They are preloaded from `HEAD_SHARED`
with `crossorigin`, which is required even same-origin: font fetches
are always CORS-mode, and a preload without it is made in the wrong
mode, ignored, and quietly fetched twice.

**The film's three outcomes.** MP4 first then WebM, each with an
explicit `codecs=` string, because a browser commits to the first
source it believes it can play and never reconsiders — listing WebM
first is what once put this film behind a play button on Safari, and
MP4 alone has nothing to play on a Windows Firefox without H.264.
There is no `poster` attribute and no `controls`, so iOS has nothing
to decorate with a play button: if autoplay is refused the gate is
simply a still photograph. A film is decoration, and decoration
never keeps anyone out of a shop.

**The film is exempt from `prefers-reduced-motion`, deliberately.** A
guard was added 2026-11-20 and taken out again 2026-11-21: the
founder reported the background was not moving for them and this was
why. Reduce Motion is one tap in iOS accessibility settings and a lot
of people leave it on, so the guard was silently serving a frozen
photograph on the one screen whose entire design is the moving film.
The loop is silent, has no flashing, carries no information and
nothing depends on seeing it. Every other reduced-motion rule on the
site stands, including the gate's own transitions.

**A moving background cannot be trusted for contrast.** Measured
across the whole 8.5s loop rather than on one frame: the poster is
the *darkest* frame, and later ones take the grass bright enough to
drop the consent line to 3.2:1. Dimming the film until everything
passed worked and was wrong — at that brightness the panther was
gone and the background was a texture, so the measurement had been
solved by deleting the feature. The fix belongs to the text, so it
is `.gate-core::before`: a wash bound to the column, flat across its
height and gone by the edges, with the film left bright. Worst case
across the loop is now 6.9:1. The gate suite samples 14 shots across
the loop and fails under 4.5:1 — if either the wash or the film's
`brightness()` is weakened, the test says so.

**The form is behind the action, not on the screen.** The gate is
an eyebrow, the mark, one solid button and a bracket link; pressing
the button (or the mark, which is the members' entrance) opens a
sheet with the form in it. That is how the original worked and it
is what keeps the gate a picture with a name on it rather than a
login page over a photograph. Escape closes a **sheet** and never
the gate — a dialog that cannot be dismissed from the keyboard is a
trap in the accessibility sense, where the gate itself is one by
design.

**SMS is an optional field, with its consent beside it.** Its own
value, its own request, its own Klaviyo list (`UiFFMg` via
`klaviyoSubscribeSms`). Typing a number is the consent act, and the
TCPA paragraph — including "not a condition of any purchase", the
clause most brands miss — is what 47 CFR 64.1200(f) requires of prior
express written consent. `SMS.CONSENT` is compliance, not copy. An
email alone subscribes no phone number and there are tests for
exactly that at both widths; leaving the number blank is not an
error, the gate opens on the email alone.

**Both halves are folded together, and that pairing is the rule.**
Until 2026-11-20 the number box and its paragraph sat open on the
screen. The founder asked for the gate stripped to a clock and one
field, so both now live behind a single "text me too" line, and the
founder chose that shape over keeping the paragraph permanently
visible when the trade was put to them.

What makes it compliant is that they move together: the disclosure
is inside the same `<details>` as the field, so it is on screen
whenever the field is and can never appear without it. **Never
unfold one without the other, and never move the paragraph out to
the fine print while the field stays folded** — a number box with no
disclosure beside it is the exact thing the rule exists to stop. The
gate suite asserts the pairing: both inside `.gate-sms`, the closed
fold no taller than its summary, and on opening, the field and the
full paragraph both rendered with the paragraph below the field.

**"10% off" on the gate is checked, not assumed.** The Early Access
flow (`TXCdzE`) on `TN58zR` is live, triggered by Added to List, and
its email renders a real ASIORTEN coupon block — read back
2026-11-14. If that flow is ever paused the CTA becomes a promise
nothing keeps, so change the copy in the same breath.

**`TN58zR` is DOUBLE OPT-IN, and that is the thing to know about the
gate's signup.** Read back 2026-11-14: `opt_in_process`
`double_opt_in`, `profile_count` **0** — nobody has completed it in
the two months since the list was created. A Client API
subscription leaves the person PENDING and Klaviyo emails them a
confirmation link; they do not join the list, and the Early Access
flow that carries ASIORTEN does not fire, until they click it.

The embed itself is **not** broken, and that was worth establishing
separately: the Email List (`TFEDaD`) is single opt-in with **48**
real subscribers, and every recent one carries a browser
User-Agent as `method_detail`, which is the signature of a
client-side subscription from a real browser. The mechanism works.
That list is just a door with a second lock on it.

So the sheet's lede names the confirmation step, the success
message asks for it, and `LIST_DOUBLE_OPT_IN` in `drop-config.js`
drives both. Flip the list to single opt-in in Klaviyo, or point
`LIST_ID` at a single opt-in list, and set that flag false in the
same change.

**A message that asks something of the reader is held on screen.**
`admit()` took a `hold` argument on 2026-11-14 because the gate used
to remove itself 320ms after showing its message — fine while that
message was "you're in", useless once it carries the one action
still required. A line shown for a third of a second has not been
communicated, it has been technically displayed.

**The gate's assets are fetched by the bootstrap, not by a `<link>`
in the head.** Three faces and a poster is 102KB, and a visitor who
is already through never sees any of it. Static preloads spent that
on every page view of every admitted customer, for a screen they
are not shown; the inline bootstrap is the only code that knows the
gate is about to appear, so it injects them there. `perf.js` proves
an admitted visitor fetches no gate font and no film.

**The gate does not claim a sellout or a restock, and the reason is
on the record.** Asked on 2026-11-14 to frame it as a huge restock of
everything after selling out. Shopify the same day: 11 of 11 products
active and buyable, 89 units, nothing sold out and nothing restocked.
The founder confirmed no stock had been ordered and that more pieces
were only likely later, and asked for the wording anyway to push
sales. It is not written, because it is a statement about inventory
that is false, and a fabricated sellout followed by a fabricated
restock is the deceptive-urgency pattern this file bans twice over.

What the gate said instead was **computed**: `tellWhatIsLeft()` reads
the live catalogue and names the dead sizes — "gone: blossom tee
black m · blossom tee white s · +5 more". On 2026-11-14 that was 9 of
30 variants, with 3 more down to a single unit: real scarcity, and
sharper than the invented kind because it is specific.

**`SCARCITY` is false since 2026-11-15**, at the founder's request:
they asked for the bar naming what is gone to come off the gate.
Nothing about it was wrong — that is a presentation call and theirs
to make. The function, its CSS and its tests all stay, and
`scarcity.js` now covers both states: that the shipped gate writes
nothing into the slot and never says "gone", and, with the flag
forced back on through an init script, that every name it would print
is still genuinely sold out and still states no ratio. So turning it
back on is one flag and the honesty guarantees come with it. The rest
of this section is why the line says what it says, and still governs
the day it is switched on.

**It names sizes and never a ratio.** The first version read "N of M
sizes already gone" and the founder was right to kill it: a
denominator advertises how much is still on the shelf, so "9 of 30
gone" also tells a shopper twenty-one are there for the taking. A
list of things somebody wanted and cannot have says only that things
go. Two names and a count, not four — four ran to three lines on a
phone and pushed the wordmark down the screen.

It reads `availableForSale`, never quantity, for the reason the
badges do: the Lanyard sits at −5 and is still buyable. It runs after
the gate paints and fails silent, so a catalogue that cannot be
reached produces no line rather than a guess, and it cannot drift
into a lie as stock moves. `scarcity.js` asserts every name printed
is genuinely sold out, that nothing still buyable is ever listed as
gone, and that no ratio appears.

**The lookbook is a page, not a strip on the gate.** Six photographs
sat open under the form until 2026-11-15; the founder asked for them
off, and they made the gate a page you scroll rather than one screen
with a name on it. `LOOKBOOK: []` empties the strip. The real lookbook
is `community.html` — titled Lookbook, in the nav as Lookbook, nine
frames — and `/lookbook` now rewrites to it in `vercel.json`, so the
obvious URL works without breaking the old one.

It is deliberately **not linked from the gate**. Every storefront page
is gated, so a link there would just show the gate again; the only way
to make it work would be adding the lookbook to `ALWAYS_OPEN`, which
puts the clothes in front of the wall and is the opposite of what the
gate is for. Refill `LOOKBOOK` to put the strip back.

Taking both off left the fine print floating ~45px below the sub-line,
because the empty `#gateMsg` live region reserves a line. It is now
collapsed with `.gate-msg:empty { min-height: 0; margin-top: 0 }` —
height only, never `display`, because a live region that is
`display: none` when its message lands is the one way to stop a screen
reader announcing it.

When the pieces are actually ordered and land in Shopify, the restock
framing is a small and honest change: `EYEBROW` to 'restocked', the
real words in `LEDE`, and the computed line keeps itself right. Do it
after the units exist, not before.

Asked a second time, more directly, to "just say we're already sold
out". Still no: 89 units across 11 buyable products makes it false,
and it is self-defeating as well as untrue — it tells people not to
try to buy the stock that exists, and it is disproved the moment
anyone gets through the gate and sees a full catalogue.

**The gate is a countdown now, and that is allowed because the date
is real.** This file bans countdowns, and the reason it gives is
exact: a countdown to a date nobody set is fake urgency and the FTC
treats it as deceptive. That ban is about invented dates. `GATE.
COUNTDOWN.TO` is not one — it is copied from the Shopify discount's
own `startsAt`:

    DiscountAutomaticNode/1576926707929
    "Black Friday 2026 - 20% Off", status SCHEDULED
    startsAt 2026-11-27T20:00:00Z, endsAt 2026-12-01T05:59:00Z
    20% of AllDiscountItems          (read back 2026-11-19)

So the clock counts to an instant that exists in Shopify and fires
whether or not anyone is watching. **If that schedule moves in
Shopify it moves here in the same change**, or the gate is counting
to nothing.

`startClock()` has one behaviour and three exits, all of them "draw
no clock": no `TO`, a `TO` that will not parse, or a sale that has
already ended per `ENDS`. Past `TO` but inside `ENDS` it drops the
digits and shows `COUNTDOWN.LIVE` instead. **Empty is valid and means
no countdown renders at all**, the same discipline `NEXT_DROP`
follows. A timer that goes on counting after the sale is the same lie
pointing backwards, which is why `ENDS` exists.

The digits are `aria-hidden` and the same fact is given once, in
words, in an `sr-only` line beside them: a live region that rewrites
itself every second is a screen-reader siren.

**The clock leads the screen.** The wordmark came down from
`clamp(3.4rem, 15vw, 8rem)` to `clamp(2.1rem, 8vw, 4rem)` because a
mark larger than the countdown made the countdown a subtitle.

**It is one colon-separated line.** It was four Anton
blocks side by side until 2026-11-20; they read as four numbers that
happened to be adjacent rather than as a time, and at `16vw` they
took the whole first screen on a phone. The labels sit beneath on
their own row. The wrapper keeps the class `.gate-clock-row` because
`live()` removes it wholesale when the sale starts, and a test
asserts the digits are gone at that point.

**What is on the screen, and nothing else.** Stripped 2026-11-21 at
the founder's request, to the reference: the mark, the clock, one
line of offer, two fields, the disclosure, one button, one line of
fine print.

- **No eyebrow.** `EYEBROW: ''`. The clock says when and the lede
  says what; a word above the mark said neither.
- **No DAYS/HRS/MINS/SECS row.** Four tracked words under the digits
  made the clock a table. The colons already say what the groups
  are, and `#ckWords` still carries the same fact in words for a
  screen reader, which it always did.
- **No foot.** The bracket links — instagram, tiktok, the support
  address, privacy, terms — are gone. On a screen whose one job is a
  signup, five links at the bottom were five ways to leave first.
  The privacy link moved into the fine print, beside the consent it
  governs. Do not restore the foot to get it back.
- **No date in the lede.** The clock directly above counts to the
  same instant.
- **The fields are rules, not boxes.** Transparent, no border but
  the bottom one. Two outlined boxes over a photograph was four more
  drawn edges than the screen needed; this is the reference's own
  treatment and it is what makes the gate read as clean.
- **The button stays solid.** The fields gave up their outlines so
  the one control that should be pressed is the only drawn shape
  left. Making it an outline too would be cleaner and convert worse.

**One line of fine print survives and may not be deleted.** It is the
email marketing consent and the privacy link, on a form that takes an
address and a phone number. Asked to strip further, move it. The TCPA
paragraph by the number is the other half and is separately required.
`.gate-fineprint` is defined **once** in `site.css` — a second block
was nearly added 120 lines above it on 2026-11-21, which at equal
specificity would have lost on document order with half its rules
silently dead.

**The one personalisation the gate does.** `greetKnown()` reads the
address stored at signup and, if there is one, hides the form and
says "you're on the list as …". Somebody who already joined is not
asked twice; they get the clock. No stored address means the form,
exactly as a first-time visitor sees it. It never guesses at anything
else, because an address is the only fact the gate holds.

**The double opt-in warning moved, it did not go.** It used to be a
clause in the lede. The lede is one line now, so the sentence sits in
the fine print with the email consent copy — still on the screen
before anybody hands over an address, which is the point: the button
promises 20% off and there is a confirmation click between them and
it. Driven by `LIST_DOUBLE_OPT_IN`, like the success message, so
pointing `LIST_ID` at a single opt-in list removes both at once.

**The hold is the time it takes to read the message, and no more.**
It was raised to 4000ms when the success copy grew to repeat the date
and the discount — four seconds of somebody staring at a wall they
have already paid for with an email, and long enough that the gate
suite's own 3300ms wait started failing, which is how it was found.
The message is short again (the clock says when, the lede says what)
and the hold is 2600ms on a double opt-in list, 900ms otherwise.

**The gate names no discount, and must not.** Every discount in the
Shopify account was read back on 2026-11-14. The only ACTIVE ones
are ASIORTEN, the 2-piece automatic and free shipping at $50;
there is **no Black Friday discount** — "12-HOUR SALE 15%" expired
2026-11-08 and THIRTY expired 2026-10-28. So `EYEBROW` says *when*,
not *what*. Create a real one in Shopify and its real terms go in
that field, in its real words.

**`AUTO` and the Klaviyo popup belong together.** Two Klaviyo signup
popups were live — `UxDQrj` "Email & SMS Popup" and `Vtp6MG` "SMS" —
and `klaviyo.js` loads on every page, so with the announcement bar's
email ask a first-time visitor was asked for the same address three
ways. On 2026-11-13, at the founder's direction: **`UxDQrj` was
unpublished** (it duplicates the overlay's job), **`Vtp6MG` was left
live** (the overlay never asks for a phone number, so it takes nothing
from SMS capture), and **`AUTO` was set true at `ROLLOUT: 0.5`**.

If `UxDQrj` is ever republished, set `AUTO` back to false — otherwise
the double ask returns. That pairing is the thing to keep straight,
and both halves are one click each. `ROLLOUT` stays at 0.5 until the
`test` bucket's purchase conversion beats `control`; if dismissals
dominate or test converts worse, turn `AUTO` off. An overlay is never
worth a sale.

**`RESTOCK_ALERTS` is false and must stay false until a flow exists.**
A sold-out card is the obvious home for "notify me when it's back",
and there is still no back-in-stock flow in Klaviyo: all 27 flows were
listed on 2026-11-13 and the triggers are Metric, Added to List,
Unconfigured and Price Drop. Klaviyo will accept a back-in-stock
subscription over the API and store it forever without sending
anything, which is exactly how the old `/client/back-in-stock-
subscriptions/` capture sent nobody anything. Sold-out pieces offer
first access to the next drop instead, which a live flow answers.

**Three kinds of capture, kept apart.** A campaign waitlist joins the
campaign's own `listId` (YNC → `TN58zR` Fall Early Access, live
"Early Access" flow). A sold-out piece goes through the shared
`klaviyoNextDropSignup` to the Email List. A restock alert does not
exist. Every signup carries the product handle, the size where there
is one, the campaign and the source as event properties, so the list
is segmentable by what the person actually wanted. SMS is never
subscribed as a side effect of an email signup — it stays its own
form with its own consent.

**Events fire on success, never on click.** `emit()` in
`drop-access.js` is called by the code path that saw the request
resolve. There is no GA4 on this site — searched 2026-11-13, no
`gtag`, no `dataLayer`, no measurement id anywhere — so
`ANALYTICS.GA4_MEASUREMENT_ID` is null and events go to Klaviyo only.
Put a real `G-XXXXXXXXXX` in that one field and gtag loads and gets
the same events, with `send_page_view: false` so this storefront's
own pageview is not counted twice.

**The A/B.** `ROLLOUT` splits eligible visitors into a sticky `test`
and `control` bucket, written once to `localStorage` so nobody flips
between sessions. A browser that refuses storage is `control`: never
interrupted and never counted. `ENABLED: false` is the kill switch —
one flag, one redeploy, nothing else to undo.

**Campaigns.** One entry per drop in `CAMPAIGNS`, exactly one
`active`. `handles: []` and `opensAt: ''` are valid and mean the page
shows no product shelf and no date — which is YNC's real state, since
the only fact this repo or Shopify holds about YNC is the name. Fill
them only from real data.

## One funnel: the gate, and nothing beside it

There is one entry point and one signup. Every URL leads to the
storefront, the gate stands in front of all of it, and the gate's form
is the only place a lead is captured.

**`/vip` and `/black-friday` are gone, with their script.** Deleted
2026-11-21 at the founder's instruction. `vip.html`,
`black-friday.html` and `assets/vip-signup.js` are removed, the
`/pages/black-friday` entry is out of `STATIC_PAGES`, and the Black
Friday row is out of `links-config.js`. Four URLs — `/vip`,
`/pages/vip`, `/black-friday`, `/pages/black-friday` — now 302 to `/`
in `vercel.json`, because the Meta ads point at the first two and a
deleted landing page is a 404 on paid traffic. They are 302 and not
301 so the ad URLs are not cached in anybody's browser for good; the
ads themselves should be repointed at the bare domain.

Do not add a second landing page. A separate page for a campaign is
how this got to two signup forms, two Klaviyo lists and two sets of
consent copy that drifted apart. The gate already is the campaign
page: it has the clock, the offer and the form.

**Nothing in a `redirects` entry but Vercel's own keys.** A `"//"`
comment key in one of those objects fails the deploy — Vercel
validates that schema strictly. Explanations go in this file.

## ONE Klaviyo list

**`TFEDaD` ("Email List"), for everything.** The gate, the footer, the
sold-out capture, `/text`, the PDP text block and the campaign
waitlist all join it and nothing else. `KLAVIYO_EMAIL_LIST_ID`,
`KLAVIYO_SMS_LIST_ID` and `KLAVIYO_EARLY_ACCESS_LIST_ID` in
`assets/site.js` are three names for the same id, kept separate so the
call sites still read as what they are.

It used to be four lists, briefly five. The gate went to `TN58zR`,
text signups to `UiFFMg`, the footer to `TFEDaD`, and `c040693` added
`SFuK88`. One person who gave an address and a number became two
profiles on two lists with two consent records, and no single list was
the audience — so no campaign could be sent to everyone.

**`TFEDaD` is the one kept because it is the only SINGLE OPT-IN list
on the account** (read back 2026-11-21), with 48 real subscribers and
a live Email Welcome Series. That is the fix for the thing that had
been quietly breaking every gate signup: `TN58zR` is double opt-in and
its `profile_count` was **zero** two months after it was created.
Every person who ever got through the gate was left PENDING on a
confirmation click that never came, so they never joined and no flow
fired. `LIST_DOUBLE_OPT_IN` is false to match. Point `LIST_ID` at a
double opt-in list again and that flag flips in the same change.

**One request, both channels.** The gate posts email and
`phone_number` on one profile in a single Client API subscription.
That endpoint grants MARKETING consent for whichever contact fields
are present, and both consents were given on that screen — the email
by pressing the button under the consent sentence, the number by
typing it under the TCPA paragraph.

## The gate's SMS field is REQUIRED

*Superseded on 2026-11-27: email OR phone, `SMS.EITHER`. See "Drop
day" under DROP ACCESS. The consent reasoning below still holds.*

`SMS.REQUIRED: true` since 2026-11-22. The phone numbers are the
point of the gate and the list has to be worth sending to on the
27th, so an email alone no longer opens it.

The compliance question was settled the last time this was true and
has not changed: **"not a condition of any purchase" stays accurate**,
because checkout runs on Shopify's own domain and is not gated —
nobody has to accept texts to buy anything. Do not make SMS a
condition of checkout; that sentence would stop being true and the
consent would stop being valid.

**The button goes last, under both fields, whichever they are.** It
used to sit on the email's row and move down only when the number
became required — two layouts for one form, and the row version was
wrong even with the number optional: a button between two fields
reads as belonging to the one above it, so the phone box under it
looked like something that happens after submitting.

**A required field cannot be folded.** The rule has always been that
the number and its TCPA disclosure move together. With the field
permanently on screen the paragraph is permanently on screen too,
which is what 47 CFR 64.1200(f) wants anyway. The `<details>` is a
plain block now.

**The button goes last, under every field it submits.** While the
number was optional the submit could sit on the email's row. It
cannot now: with a required field below it, a button there reads as
belonging to the email alone and invites a press before the number is
typed — an error message instead of a signup, on the one screen
between a paid click and the shop.

**"Not a condition of any purchase" stays true and has to.** The gate
is a marketing wall on public URLs and checkout is on Shopify's own
domain, ungated, so nobody is required to accept texts in order to
buy. Do not make SMS a condition of checkout; that sentence would
stop being true and the consent would stop being valid.

**International numbers are not walled out.** `e164()` in
`drop-gate.js` reads a bare 10 digits as US/Canada and keeps any
country code entered with a `+`. A US-only rule was survivable while
the number was optional; with it required it would lock every
overseas visitor out of a shop that ships internationally.

## Black Friday 2026: 10% public, 20% for the list

**Rebuilt by Ayush on 2026-11-23 and read back the same day.** Two
discounts, both SCHEDULED, both `combinesWith` false on all three
axes. **Do not turn combinations on, do not raise either percentage,
and do not create a new discount during the window** — one extra
automatic above 10% silently overrides the public tier.

    DiscountAutomaticNode/1578519625945
    "Black Friday 2026 - 10% Public", 10% off order, no code
    startsAt 2026-11-27T20:00:00Z  (2:00 PM CST)

    DiscountCodeNode/1578520248537
    "ASIORLIST", 20% off order, one use per customer
    startsAt 2026-11-27T19:30:00Z  (1:30 PM CST)

    both endsAt 2026-12-01T05:59:00Z

**`ASIOR30` and the old 20% automatic were DELETED**, and the reason
is margin, not preference. Landed cost on the ASR Shorts is $26.00
against $35.99 retail — a 1.38x markup where the rest of the line
runs 1.6x to 2.3x. At 30% off that piece sells for $25.19 and loses
81c a unit before card fees. **20% is the floor, not a starting
position.** The underlying problem is one piece priced so tight that
it caps every promotion the brand can run; that is a pricing fix at
the next production run, not something to work around each sale.

*Superseded 2026-11-27: `COUNTDOWN.TO` is 20:00Z and the password
covers 1:30 to 2:00. See "Drop day" under DROP ACCESS.*

**The 30-minute head start is the real offer.** `COUNTDOWN.TO` and
`OPEN_AT` are both 19:30Z — ASIORLIST's own `startsAt` — so the wall
lifts exactly when a member can first use the code. Lifting it at
20:00 instead would leave the list unable to reach the shop during
the only window that belongs to them, which is the whole thing they
signed up for.

`PUBLIC_PCT` in `drop-gate.js` is **10**. The member line states the
difference between it and `MEMBER_OFFER.PCT`, so a stale 20 there
would have the gate offering "extra 0%".

**"Any 2 pieces 15% off" is DEACTIVATED for the window**, and the
Shopify behaviour behind that is worth remembering: when two
AUTOMATIC discounts both apply and neither combines, **Shopify gives
the customer the better one**. Any two-item public cart would have
taken 15% over the 10% public tier, leaving the 20% list code worth
only five points more than what anyone off the street gets.

`MULTI_BUY: null` switches off every mention — except that the
announcement bar had the line **hardcoded into 21 built pages**, so
nulling the flag alone left the bar advertising a dead discount.
`build.js` now derives `ANNOUNCEMENTS` from the flag, and
`syncTimedOfferCopy()` in `site.js` removes the message at runtime so
pages built before the change are also right. **Turn it back on after
Nov 30** if it is wanted as a standing offer: in Shopify first, then
restore the object. Nothing does it automatically.

**The free-shipping threshold follows the public tier.** Shopify
evaluates `TOTAL_PRICE` for the free-shipping rate *after* discounts.
`BFCM_WINDOW.FREE_THRESHOLD` is **55.56** ($50 / 0.90) — it was 62.50,
correct only while the automatic everyone got was 20%. A member using
ASIORLIST really does need $62.50, but the site quotes the public
figure because that is the one true for anyone without a code; the
cart's own bar reads Shopify's live totals, so a member sees the
truth there. `START` is 1:30 PM CST, with the first tier, not 2:00.

**Still active and fine:** ASIORTEN 10%, two SIGNUP batches at 5%
(1,800 codes), two AFFILIATE batches at 5%, and the OCU/ReConvert app
discounts. None can stack onto the Black Friday tiers, because ours
are set not to combine and combining requires both sides to allow it,
and all are worth less than 20% so a holder will use ASIORLIST
instead. ASIORTEN is back in the PDP trustline now that no automatic
outranks it, and `BFCM_WINDOW` hides it again during the sale — where
it is worth exactly nothing over the 10% public tier.

**Audience:** `BFCM 2026 - Master Send Audience` in Klaviyo, 285
members, defined as can-receive-email OR can-receive-SMS, auto
updating. `BFCM 2026 VIP Early Access` (`SFuK88`) is still empty —
nothing on the site sends to it.

## Black Friday Exclusives, preorder on the card, the sale line

Added 2026-11-27 at Ayush's request.

- **`BF_EXCLUSIVES`** in `launch-config.js`: Black JAG Sweats and ASR
  Sweats (both ACTIVE, $45.99, S/M/L). A homepage row headed BLACK
  FRIDAY EXCLUSIVES directly **above** Fall, same layout, with a View
  all to `/collections/black-friday-exclusives.html`, which `build.js`
  generates from the handle list like `CATEGORIES`. It is **not in
  the nav**. A matching Shopify collection was created at the
  founder's explicit OK on 2026-11-27 (`Collection/495165407449`,
  manual, handle `black-friday-exclusives`, both sweats), so the
  products are no longer collection-less in Shopify. The site still
  reads the config list, deliberately, on drop day; switching the
  entry to `SHOPIFY_COLLECTIONS` would make Shopify the source. Null the key to remove row, page and link.
- **`PREORDER_SHIP`**: handle → shipping window, copied from each
  product's Shopify description ("In Production: Ships in 4-6
  weeks"). Every card for such a handle gets a PREORDER badge and
  "Preorder · ships in 4–6 weeks" under the price, at build and on
  live re-render, so a shopper adding from a grid knows before it is
  in the bag. `build.js` warns if the description stops saying it.
  Never add a window the description does not state.
- **`BFCM_WINDOW.SALE_LINE`** in `promo-config.js`: "Black Friday: 10%
  off everything, taken off at checkout", first in the announcement
  bar from the public tier's `startsAt` to its `endsAt` and nowhere
  else. Both BF discounts are order-level, so without it a card shows
  full price and nothing says a sale is on. Names no code.

- **`LOCAL_PHOTOS`** in `launch-config.js`: the concrete flat lays
  Ayush sent on 2026-11-27, in `images/flat/` at 400/800/1200/2000
  wide, used **site-side** (founder's choice; nothing uploaded to
  Shopify, so cart and checkout keep Shopify's images). `lead` is the
  tile, first PDP frame and OG image (only the two BF sweats); `hover`
  is the card's second photograph and next PDP frame; `extra` adds PDP
  frames. One rewrite, `withLocalPhotos`, in `site.js` and mirrored in
  `build.js`, so every renderer sees the frames as ordinary images. A
  local frame is never a crop-fit tile candidate unless named `lead`.
  Garment-to-photo matching was done against the Shopify descriptions;
  remove an entry to go back to Shopify's photos.

- **The red BLACK FRIDAY SALE marquee** (founder, 2026-11-27). A
  `--sale-red` band above the announcement bar, phrases from
  `SALE_LINE.MARQUEE`, scrolling; still under reduced motion, paused
  on hover. It is the one colour besides photographs and the one extra
  ambient motion, both by the founder's explicit call, and both exist
  only inside the public discount's window (`saleLive()` in `site.js`).
  While it shows, the bar's own sale line is dropped. `?sale=preview`
  shows it early for an audit, for that tab only.
- **Spacing pass, same day.** Caption 14px under the photograph, price
  6px under it, grid row gap 48px (36px on a phone). On a phone the
  photographs stay edge to edge but captions and row headings are
  inset 12/16px.
- **The client tile now matches the build's.** `leadImage` in
  `site.js` carries the same crop-fit rule as `build.js`, and
  `PRODUCT_CARD_FIELDS` asks for 8 images like the build does.
  Before, JAG Shorts' tile swapped after load.

## Black Friday, as finally shipped (2026-11-27, founder's calls)

**The sale ends Mon Nov 30, 9 PM CT (`2026-12-01T03:00Z`).** Both
Shopify discounts were moved there (briefly 9 PM Black Friday, then
Cyber Monday). `SALE_LINE.UNTIL`, `BFCM_WINDOW.END` and
`COUNTDOWN.ENDS` all say the same instant; if one moves, all move, or
the countdown becomes a fake timer. The founder first asked for a
timer to 9 PM Friday while the sale ran on; that was declined as a
false deadline, and they chose to move the real end instead.

**ASIORLIST works for every customer.** It was limited to the Shopify
segment "Asior Email + SMS Subscribers" (Shopify's own marketing
status), which people who sign up through Klaviyo on this site are
not in -- they would have been shown the code and refused at
checkout. Context is now all buyers, still one use per customer.

**The offer as stated:** everything shows its regular price struck
through and the price after the public 10% (display only, computed
the way Shopify rounds, inside the sale window only -- `applySalePrices`
in `site.js`); signing up makes it 20% in all (ASIORLIST replaces the
10%, nothing stacks). The red bar scrolls "Black Friday sale / 20% off
sitewide when you sign up / Ends in {countdown}", and the same clock
sits above Add to bag, the cart's Check out and the drawer's Checkout.
Everything comes off by itself at the end instant, on an open page too.
Strikethroughs larger than the real 10%, or former prices higher than
the regular price, were asked for and not built (fake reference
pricing).

**The popup offers the discount.** During the sale `drop-access.js`
shows "20% off sitewide" with an email-or-phone form and prints
ASIORLIST once Klaviyo accepts the signup; outside the window it
reverts to its old copy.

**Preorders are not labelled on cards** (founder): the two sweats'
cards are plain links with no quick-add, so the shipping window is
always read on the product page -- Preorder button, "Ships in 4–6
weeks" -- before anyone can buy.

**No "restock" wording.** Asked for "fall collection restock" on
2026-11-27; Shopify showed no units added since Nov 16. The Fall row
reads "Fall collection · Black Friday prices" during the sale instead.

**Fixes found while testing:** the related-products rail threw on every
product page (lite query lacked variants); the contact form posted to
this static site and every message was lost -- it now opens the
shopper's mail app addressed to the support inbox; the waitlist email
form joined the dead double opt-in list `TN58zR`, now `TFEDaD`; the
gate's markup leaked "[object HTMLDivElement]"; storage that refuses
(blocked cookies) left Add to bag disabled -- an inline shim at the top
of `HEAD_SHARED` swaps in memory storage; an expired saved cart id now
yields a fresh cart instead of an error; after the gate's opening
instant the head bootstrap no longer hides the page or preloads gate
assets (`GATE_OPEN_MS`, stamped by the build). Card size picker
redrawn as one segmented bar; Tops/Bottoms banners are the concrete
flat lays; photographs fade up as they decode (`wireImageFade`).

### Same day, later (founder, ~12:40 CT)

- **The sale started early:** both discounts' `startsAt` moved to
  `2026-11-27T18:40Z` ("apply all the sales right now"); `SALE_LINE.FROM`
  and `BFCM_WINDOW.START` follow. The gate still lifts at 20:00Z.
  Read back on a real Storefront cart: $42.99 polo, automatic -$4.29 =
  $38.70; with ASIORLIST -$8.59 = $34.40. Shopify rounds the discount
  **down** to the cent, and `saleCents()` does the same.
- **Shopify images only.** `LOCAL_PHOTOS` is `{}`; the flat lays live
  on the lookbook (13 frames, leading) and the Tops/Bottoms banners,
  never as product photographs. JAG Set leads with its own first photo
  so it no longer shares a tile with the Crewneck.
- **"10% off" is said nowhere.** "Massive Black Friday sale" on the red
  bar (a link to Black Friday Exclusives), the grey bar (with the live
  clock, replacing free shipping for the window), the gate lede; a red
  "Black Friday deal" ribbon on every buyable card and a deal chip by
  the PDP price; the PDP's ASIORTEN line becomes a red sale line.
- The hover photograph used to stay shown after one hover; it now fades
  back out. Image tiles show a faint sheen until the photograph loads.
- **Still declined:** "restocked" (no units added) and markdowns deeper
  than the real discounts (20% is already the margin floor on ASR Shorts).

### Same day, ~1 PM CT (founder)

- **The marquee is quiet now:** 28px, oxblood `#4a0d14`, 10.5px type,
  70s loop. "Too much, hurts my eyes." Same words: Massive Black Friday
  sale / Fall collection under $40 / Ends in {countdown} / Sign up for
  an extra 10% off. "Under $40" is only claimed of Fall (true at sale
  prices); "$40 or lower sitewide" was asked for and is false.
- **"Sign up for an extra 10% off"** replaces the PDP sale line and
  sits above the cart's clock; both open the popup on its form
  (`AsiorDrop.openSaleForm`). Popup: "An extra 10% off." -- true, the
  code takes the order from 10% to 20% in all.
- **Shop all:** Black Friday exclusives, then Fall, then
  `SHOP_REST_ORDER` (JAG Sweats, JAG Crewneck, Blossom, Lotus), then
  the rest -- the same in the build and the live render, which used to
  drop the headings.
- **`SALE_PAGE`**: `/collections/black-friday-sale.html`, "Black
  Friday", first in the nav: the two exclusives then the four Fall
  pieces, in config order. Not called a restock page.
- JAG Set was set to DRAFT in Shopify at 12:57 CT, so it is off the
  site; that was done in Admin, not here.

### Same day, ~1:15 PM CT (founder)

- **One bar.** The scrolling band is gone; the announcement bar flips
  between "Massive Black Friday sale · Ends in {clock}", "Fall
  collection under $40" and "Sign up for an extra 10% off" (a link to
  `/extra10`), and reverts to free shipping when the sale ends.
- **`/extra10`** (`extra10.html`): "Get an extra 10% off. Free." The
  founder asked for a page for it, which is a second landing page --
  so it shares everything with the gate and popup: `GATE.LIST_ID`,
  `GATE.SMS.CONSENT` read at run time, `MEMBER_OFFER` for the code,
  shown only while the sale is live.
- **The popup opens on arrival for everyone during the sale** (first
  page, 3s), never over the gate, never for a browser that cannot keep
  storage (it could not remember a close); "I'm already signed up"
  closes it for good.
- Shop all's Fall and Black Friday sections use the whole catalogue:
  the "recently viewed" rail had been removing the pieces a shopper
  had looked at, so Fall showed only the Holes Tee. That rail is now
  headed "Get it before the sale ends". Both sweats are in Bottoms.
- **Not done, waiting on the founder:** lanyards 40% off with a free
  lanyard on every order, and a 10% code that stacks. The lanyard sits
  at -5 units (oversold) and a stacking 10% takes the floor past 20%,
  which the margin note on ASR Shorts says loses money.

### Shopify visitor tracking was not landing (fixed 2026-11-27)

Shopify Analytics showed 19 sessions in 14 days and none on drop day.
`assets/shopify-analytics.js` posted single events to Monorail's
`/v1/produce` with a page-view payload Hydrogen never sends and
camelCase custom events; Monorail validates against the schema and
`no-cors` hid every rejection. It now mirrors
`@shopify/hydrogen-react`'s `sendShopifyAnalytics`: a batch to
`/unstable/produce_batch`, `trekkie_storefront_page_view/1.4` with
`appClientId: '6167201'`, title, currency and contentLanguage, plus
snake_case `custom_storefront_customer_tracking/1.2` events
(`page_rendered`, `product_page_rendered`, `product_added_to_cart`).
The sandbox cannot reach Monorail, so delivery was checked by
intercepting the request, not by Shopify's reports; read the
Sessions report back after a deploy to confirm. This supersedes the
"session number is not the instrument" note under Attribution.

## The gate A/B

`GATE.AB` in `drop-config.js`. Two versions of the gate's copy, split
by a sticky bucket, with the bucket written onto the **Klaviyo
profile** (`gate_variant`) and onto the **`Gate Unlocked` event**. An
experiment whose variant is recorded nowhere is a coin flip; on the
profile it can be segmented on, on the event it can break down a
metric, and both answer different questions.

**It is OFF as shipped, since 2026-11-22.** Ayush asked that every
visitor see the version that leads with what signing up gets them,
because that is what the ads promise. `AB.ON: false`, so everyone
gets the default lede. The mechanism is untouched — bucket,
stickiness, `gate_variant` on the profile, `Gate Shown`,
`Gate Dismissed` — and `ON: true` starts it again. While it is off
every visitor is bucket `a` and still stamped, so the numbers stay
readable rather than going blank. `ab.js` forces it back on to test
the mechanism and asserts the shipped off state separately, the way
`scarcity.js` covers its flag.

If it is turned back on, give variant `b` its own `LEDE` again: the
default now carries the member framing, so as written both buckets
would be identical and the test would measure nothing.

**What it tests: which number to lead with.** Variant `a` is the
default ("30% off when you sign up. 20% for everyone else."), `b` the
other order ("20% off sitewide. when you sign up, extra 10%."). Both
are true and both end in the same place — the shopper who signs up
enters `ASIOR30` and pays 30% either way.

**No percentage is typed in any lede.** `LEDE` is the fallback for
when there is no member offer; `LEDE_MEMBER` is a template with
`{member}` and `{public}` filled from `MEMBER_OFFER` and the public
figure. Writing "30% off when you sign up" into `LEDE` directly was a
bug for about ten minutes on 2026-11-22 — the same hole variant `b`
had, where a literal survives the code being pulled in Shopify and
the gate goes on promising it. `offer.js` catches it by forcing
`MEMBER_OFFER` to null.

**`Gate Shown` is the denominator and it has to stay.** Signups per
variant with no impressions per variant is not a result: if `a` is
shown twice as often it "wins" on volume while losing on rate. It
fires once per **session**, in `sessionStorage`, for the reason
`trackArrival()` does — 22 pages of browsing is one visit, and
counting page views would inflate the denominator in the direction
that flatters us. A browser refusing storage is bucket `a` and is
counted in neither column.

**A variant may change copy and nothing else.** `LEDE` and `SUBMIT`.
Not the fields, not the consent text, not the list, not whether the
number is required. A variant that changes what somebody agrees to is
two privacy policies, not an experiment; one that changes the form
changes what the numbers mean. `ab.js` asserts both variants render
the same fields, the same required flag and the same two consent
blocks.

**The experiment does not run unless the member offer is live**, and
that is what keeps the honesty guarantee whole. Everywhere else the
30% is computed from `MEMBER_OFFER`, so clearing it in Shopify
removes the figure everywhere at once. Variant `b` states it in a
literal string no config change can reach, so with `ASIOR30` pulled
half of all visitors would go on being promised it. Rather than ban
literals in variant copy — a rule nobody would remember — the A/B is
simply off without a live offer, which is also just correct: it is a
question *about* the member offer.

**The button's label is computed too**, by `submitLabel()`. That was
the second half of the same bug: gating the A/B fixed variant `b`'s
lede while `CFG.SUBMIT` still read "Get 30% off" as a literal, so a
pulled code left every visitor with a lede promising nothing and a
button promising 30%. **Never type a percentage into `SUBMIT` or into
a variant.** The fallback says what the button does, not what it is
worth.

Both holes were found by `offer.js` forcing `MEMBER_OFFER` to null,
not by reading the code. Keep that test.

## Klaviyo onsite tracking: the queue is `_learnq`

**`klaviyoOnsite()` returned `window._klOnsite` from 2026-10-05 to
2026-11-21, and no such array exists in Klaviyo.** Every push went
into an object nobody read, silently, for seven weeks. Klaviyo's
onsite queue is `_learnq`; klaviyo.js replays whatever is in it once
it boots, which is why pushing before it loads is safe.

What that broke, and the evidence: `Viewed Product` ran 100, 179,
122, 64, 62, 77, 44, 69 events a week through the week of
2026-10-19, then **0** from 2026-10-26 onward (read back
2026-11-21). Browse Abandonment never fired, because this is the
path that sets the `__kla_id` cookie the flow keys off.
`klaviyoIdentify()` rides the same queue, so signups were never
stitched to their onsite activity either.

**One function owns the metric.** `klaviyoViewedProduct()` pushes to
`_learnq` *and* fires the server-side twin. Both pages used to also
call `klaviyoTrack('Viewed Product', { product, handle })`
themselves — a second event on the same metric with a thinner
property set — and the two had already drifted: the onsite shape
carried `ProductID`, `Price`, `ImageURL` and `URL`, the other
carried none of them. Two call sites for one metric is how that
happens. Do not add a third.

The shape Browse Abandonment expects is `ProductName`, `ProductID`,
`URL`, `ImageURL`, `Price`, plus the lowercase `handle`/`product`
the existing flow templates read. Renaming any of them silently
stops the flow.

## `ROLLOUT` does not gate the gate

Reported on 2026-11-22: "`ROLLOUT: 0.5` shows the lock screen to only
50% of visitors, the other 50% land on the open shop." It does not.

`ROLLOUT` lives in `drop-access.js` and splits the **overlay's**
`asior_drop_bucket`. `drop-gate.js` never reads it, or that bucket,
or anything else probabilistic. Its only three exits are `GATE.ON`
false, an `ALWAYS_OPEN` path, and `opened()` — a browser that has
already signed up (`asior_gate_opened_at`) or dismissed
(`asior_gate_dismissed`). `rollout.js` proves it: both buckets forced,
and 40 fresh visitors, 40 of 40 gated.

So a browser seeing no lock screen has either been through it before
or visited while `GATE.ON` was false — which it was between `c040693`
on 2026-11-20 and the fix on 2026-11-21. Clear those two keys to see
it fresh, or use a private window.

Do not "fix" this by adding a rollout check to the gate.

## Build step (`scripts/build.js`)

Run via `npm run build`. It:
1. Generates `/products/<handle>.html` for every Active product in the
   live Shopify catalog.
2. Writes `sitemap.xml` from a `STATIC_PAGES` list plus every generated
   product page.
3. Syncs shared markup (`HEADER_FULL`, `HEADER_MINIMAL`, `FOOTER_HTML`)
   into every page listed in `SHARED_MARKUP_PAGES` — edit the header/nav
   in exactly one place in this file, not per-page.
4. Pulls the current Privacy Policy / Terms of Service text from the
   live Shopify-hosted policy pages into `privacy-policy.html` /
   `terms-of-service.html` at build time. Edit those policies in Shopify
   Admin, not in this repo — a sync failure is non-fatal and leaves the
   previous synced text in place.

## Checkout domain — known gap

Checkout currently exits to Shopify's default domain
(`b0vvek-yz.myshopify.com`, referenced in `scripts/build.js` and
`assets/site.js`), not `checkout.asiorclothing.com`. That custom-domain
checkout is the pending target but is not live yet — do not rewrite the
checkout redirect (`location.href = <cart>.checkoutUrl` in `product.html`,
`cart.html`, `lanyard.html`) until the domain is actually configured on
the Shopify side and the founder confirms it's ready. Touching live
purchase flow on a guess is worse than leaving the gap.

## Testing

There is no committed test suite in this repo. Verification is done with
ad hoc Playwright scripts (mocking `**/graphql.json`) run from a
scratch directory against a local static file server — not checked into
the repo, not run in CI. When making UI changes, write a throwaway script
that mocks the Storefront API response shape actually used by the page,
and check both desktop and mobile viewports.

## Standing process for changes here

- Work on a branch. Show the diff.
- Playwright verification at desktop and mobile widths, with screenshots,
  first. Once verification and the regression suite pass and the diff's
  been shown, commit and push without waiting for a separate go-ahead —
  standing approval, no need to re-approve each batch.
- Stop and ask first instead of pushing when: a test fails, something's
  ambiguous, or the change touches the checkout/purchase flow
  specifically (cart mutations, `checkoutUrl` redirects, the domain
  Shopify checkout exits to).
- Don't invent product facts, copy, measurements, prices, or sizes.
- Don't add fake urgency, fake stock, fake reviews, or fake
  strikethrough/discount pricing.
- If a request describes Shopify Liquid theme architecture
  (`templates/`, `sections/`, `snippets/`), it's describing a codebase
  that isn't this one — map it to the real static-site file and say so,
  don't go looking for files that don't exist.
- If something is blocked, skip it and keep going; list blockers at the
  end instead of guessing past them.
- Don't touch live/production files (Shopify Admin, Klaviyo campaigns)
  without flagging it explicitly first.

- **EXTRA10 is not named on the site** (founder, 2026-11-27 2 PM). The PDP, cart and bar say "Sign up free for an extra 10% off" with a button that opens the popup form (or /extra10); signup yields ASIORLIST. EXTRA10 still works in Shopify.
