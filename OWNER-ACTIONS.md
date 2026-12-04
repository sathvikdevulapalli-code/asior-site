# Owner actions

Things that need a decision or a Shopify Admin edit. Nothing here can be
done from this repo: product copy, prices and policies live in Shopify,
and this codebase never writes to Shopify Admin or Klaviyo.

Everything below was read back from the live store, on 2026-10-26
unless an item says otherwise. Each item says what is true now, so none
of it has to be taken on trust.

---

## 000. Higher-resolution originals (2026-10-28)

The full-bleed photographs cannot be made sharp on a retina laptop from
what is in the repo. Measured as served file pixels over device pixels,
where 1.0 is exactly sharp:

| | source in repo | 390 @3x | 1024 @2x | 1440 @2x | 1920 @1x |
|---|---|---|---|---|---|
| Hero (shorts duo) | **1536px** | 1.31 | 0.75 | 0.53 | 0.80 |
| Campaign band | 1717px | 1.37 | 0.84 | 0.60 | 0.89 |
| Story band | 1717px | 1.37 | 0.84 | 0.60 | 0.89 |

Phones are fine. Everything from a 1024 retina screen up is soft, and
no amount of markup fixes it: the pixels are not in the files.
Upscaling is banned and would not help anyway.

**What is needed:** a 4000px-wide export of three photographs —

1. the hero (two models on the steps, the one sent by email as
   1536x2304)
2. `OLI04001` (the campaign band)
3. `OLI04155` (the story band)

Pixieset originals are 4000x6000, so these exist; the copies in
`images/originals/` are only 1717x2576. Drop the full-size files in and
the variants regenerate from them.

Note the hero is the *weakest* image on the site at 1536px, below even
the 1717px originals, because it came in as an email attachment rather
than from the shoot.

## 00. Kill THIRTY before the ads run (2026-10-28)

Read back from the live store today. Seven discounts are ACTIVE:

| Code | Off | Risk |
|---|---|---|
| **THIRTY** | **30%** | **a dictionary word anyone can guess** |
| ASIORTEN | 10% | intended, the only code the site names |
| AFFILIATE x2 | 5% | random 8-character codes, not guessable |
| SIGNUP x2 | 5% | random 8-character codes, not guessable |
| Any 2 pieces 15% off | 15% | automatic, intended |

**THIRTY is the one that matters.** It is a plain English word, active,
30% off, and nothing stops a visitor typing it into the checkout. Send
paid traffic at the store with that live and some of it will find it.
The AFFILIATE and SIGNUP codes are random strings like `JDHF4DCC`, so
they only leak if someone shares them — lower priority, same fix.

None of these is named anywhere on the site; this is purely a Shopify
Admin cleanup. The site has no way to stop a code being typed at
checkout, so it cannot be fixed from this repo.

## 0. Six product photos to upload (Ayush, 2026-10-27) -- DONE 2026-10-28

Uploaded to Shopify on 2026-10-28 with the alt text below, appended after
the existing media. Five are the photographer's 2400x3600 Pixieset
originals (OLI04212, OLI04094, OLI04013, OLI03931, OLI04001); the JAG Set
shot is not in the gallery, so it is Ayush's 1170x1560 copy. The
remaining note below about the Holes Tee description still stands.

The banner is done in this repo. The six **product** photos cannot be:
product images live in Shopify, and this codebase never writes to
Shopify Admin. They need uploading by hand, with the
alt text below set on each media item — the site reads `altText` from
Shopify and falls back to the product name, so it is not something the
repo can supply.

Upload the **originals**, not compressed copies. The site requests
resized WebP variants from Shopify's CDN (`w400`/`w800`/`w1200`), so
compressing before upload only loses quality. That is the opposite of
the banner, which is served from this repo and so was compressed here.

Shopify appends new media to the end, which is what "don't remove or
reorder the existing photos" asks for, so no reordering is needed.

| Product | File | Alt text to set |
|---|---|---|
| Asior Polo | `asior-polo-stone-wall.jpg` | Two models against a stone wall in the black Asior polo |
| Asior Polo | `asior-polo-steps.jpg` | Two models on concrete steps in the black Asior polo and black Asior shorts |
| JAG Set | `jag-set-crewneck-sweats.jpg` | Model in the grey Asior crewneck and matching sweatpants |
| Holes Tee | `holes-tee-trees.jpg` | Model in the black Asior holes tee, leopard pattern showing through |
| JAG Shorts | `jag-shorts-steps.jpg` | Two models on concrete steps in grey Asior shorts with a leopard side stripe |
| ASR Shorts | `asr-shorts-steps.jpg` | Two models on concrete steps in black Asior shorts with a tonal leopard print |

**Two things worth knowing before you upload.**

*Ayush's numbering does not match the order the photos were attached.*
The email asks for "photo 5" as the banner and describes it as the two
models on concrete steps in grey shorts — but the fifth attachment is
the stone-wall polo shot. Every photo was matched by its description
instead, which is unambiguous, and the product list cross-checks it:
item 5 says JAG Shorts gets the same photo as the banner, and that is
the grey-shorts shot. The descriptions and the cross-reference agree,
so the number is the part that is wrong. Worth a reply to Ayush before
anyone works from those numbers again.

*The Holes Tee photo disagrees with its Shopify description.* The
description reads "Distressed print across the body". The photograph
shows actual cut-out holes with a leopard-patterned layer visible
through them, which is not a print. This is the open question from the
earlier audit, and the photo answers it — but confirm the construction
before rewriting the description, and fix it at the same time as the
other description defects below.

A smaller one: the JAG Set and JAG Crewneck currently lead with
hash-named PNGs rather than shoot photography, so the new crewneck
photo will sit behind one in the grid tile. Making it the tile means
reordering, which Ayush asked not to do — so it is left alone. Say the
word if you want it promoted.

## 1. The JAG Set is now the worse deal

The automatic discount created on 2026-10-26 is
`DiscountAutomaticNode/1570203828441`, "Any 2 pieces 15% off", ACTIVE,
with `minimumRequirement` = a **quantity** of 2. Shopify counts units in
the cart, and the JAG Set is one unit.

| What the shopper buys | Units | Pays |
|---|---|---|
| JAG Set | 1 | **$80.00** |
| JAG Crewneck + JAG Sweats separately | 2 | **$76.50** (15% off $90) |

So the bundle costs $3.50 more than buying both pieces it contains. The
Set was $10 off before the discount existed; the discount overtook it.

Options, all yours: lower the Set, exclude the Set from the discount,
raise the two pieces, or leave it. Nothing on the site currently points
this out, and the site does not compute discount amounts, so no page is
lying — the arithmetic is just unfavourable.

## 2. Product descriptions with real defects

All in Shopify Admin → Products → Description.

**JAG Crewneck** — two misspellings and a claim that cannot be kept:

> High quality jaguar **chenile embrodiery** that **won't get damaged
> after washing**.

"chenile embrodiery" → "chenille embroidery". The durability promise is
absolute and unqualified; soften it or drop it. Same paragraph above
says the fabric "doesn't feel thin or cheap", which argues with the
reader rather than describing the garment.

**JAG Sweats** — the same kind of claim:

> High-quality print that **doesn't crack or fade after washing**.

**The two contradict each other on fit.** The Crewneck says "Relaxed fit
through the body with slightly dropped shoulders"; the Sweats say
"Relaxed fit with a slight taper at the ankle... Not too baggy". But the
JAG Set, which is those exact two garments, says "The crewneck is boxy
and cropped. The sweats are baggy." Both cannot be right, and a shopper
reading the Set page and then the Sweats page sees the difference.

**JAG Lanyard** — `descriptionHtml` is empty. The page has nothing to
say about it. It needs at least a material and a length.

**JAG Set** — the description hardcodes "$80" and "$45 each". Both are
correct today. They will not update themselves if a price changes, and
the page already shows the real price from Shopify directly above the
text, so the figures in the sentence are duplication that can only ever
go wrong.

**Not a defect, checked anyway:** the Helia Pendant says "Sun spiral
pendant on a silver chain" and the title says "Silver". Neither claims
sterling. Leave it unless you can confirm the metal. The Holes Tee says
"Distressed print across the body" — so the effect is printed, not
physical holes; that answers the open question and needs no change.

## 3. Two product titles are cased differently from the rest

Shopify has `ASR shorts` and `JAG shorts`, against `JAG Sweats`,
`JAG Crewneck` and `Holes Tee`. In a grid row the two lowercase ones
read as though someone else typed them.

The site now displays them as **ASR Shorts** and **JAG Shorts** through
`DISPLAY_NAMES` in `assets/launch-config.js`. That is a display-layer
patch over the real problem. Fix the titles in Shopify and delete those
two entries — the handles, variant IDs, cart and checkout are untouched
either way.

## 4. YNC — the name came off the homepage

The only fact about YNC anywhere in this codebase or the Shopify
catalogue is the name. There is no date, no product list, no price, no
description.

The homepage band used to show it: the word "YNC" and "Join the list
for YNC updates." Someone arriving from an ad has no idea what that
is, so on 2026-11-07 the band was changed to say what the list
actually does — "The next drop / One email when it goes live. Nothing
else." — pointing at the same waitlist. That claim is backed: the
Fall Early Access list (`TN58zR`) has a live "Early Access" flow, so
the mail does get sent.

**To put YNC back, send the facts**: what it is, when it lands, who
gets it first. A date would also switch on the countdown and
COMING-card machinery that already exists in `NEXT_DROP`; without a
real date none of it renders, which is deliberate.

## 4b. Photographs that are smaller than the page needs

Nothing here is a code fix — the pixels do not exist and upscaling is
not an option. Each of these shows visibly soft on a retina screen.

**Product photos in Shopify, on the product page gallery.** The PDP
paints its frames about 800px wide, so a 2x screen wants ~1600px.
These uploads are smaller than that, worst first:

| Product | File | Has | Wants |
|---|---|---|---|
| "Blossom" Tee | `IMG_7357.jpg` | 838px | 1600px |
| Asior Lanyard | `IMG_8185.jpg` | 919px | 1600px |
| "JAG" Crewneck | `BCO.37b48489….png` | 1024px | 1600px |
| "Blossom" Tee | `c238690e….jpg` | 1066px | 1600px |
| "JAG" Set | `99F17712.jpg` | 1170px | 1600px |
| "JAG" Crewneck / Set | `jag-set-crewneck-sweats.jpg` | 1170px | 1600px |
| "JAG" Sweats | `IMG_8617.jpg` | 1170px | 1600px |
| "Lotus" Tee | `IMG_1553_Original.jpg` | 1229px | 1600px |
| Asior Polo | `IMG_6821.jpg` | 1256px | 1600px |
| "Holes" Tee | `IMG_6833.jpg` | 1281px | 1600px |
| "JAG" Set | `171a4f21bb21.png` | 1415px | 1600px |

Re-upload any of these at 2000px or more on the long edge and the
site picks the larger rendition on its own — Shopify does the
resizing, nothing in the repo changes.

**The lookbook set.** `look-01` to `look-15` are 800x1200 originals.
That is fine where they are small, and the gallery was reordered on
2026-11-07 so the six wide cells all fall on the campaign frames,
which have 1600px. But the collection-page banner strip
(`/collections/tops.html` and the rest) paints `look-01/02/03` at
479px, which wants 958px on a 2x screen and gets 800. Those three are
the only files in `images/` carrying camera EXIF, which is why the
banner is restricted to them — so this is left alone rather than
swapped for a campaign frame. **Send the 800px looks again at 2000px
or more and the banner sharpens with no code change.**

**The homepage hero.** `oli04155` tops out at 2400px and the hero is
full-bleed, so a 2x 1440 laptop wants 2880. It sits at 0.83. The
4000px original from the shoot would close it.

**The Kova Firefly render.** `Firefly_GeminiFlash_….png` is still the
first media item on "Lotus" Tee in Shopify. The site already demotes
it — it is never the grid tile, the link preview or the first gallery
frame — but it is still reachable in the gallery, and it is an
AI-generated image on a real product. Deleting it in Shopify Admin is
the founder's call, not this repo's.

## 4c. Model sizes for the other nine products

The product page now shows, under the price, what the models in the
photographs are wearing. Two are filled in, from you:

- **"Scripture" Polo** — Models: 5'2" & 5'7" wear S · 6'0" wears M ·
  6'5" wears L
- **JAG Shorts** — Models: 5'2" & 5'7" wear S

Every other product renders **no line at all**, because there is no
model-size data for them anywhere — not in Shopify, not in this repo.
A guessed one is a measurement the site invented and somebody orders a
size against it, so nothing is shown rather than something plausible.

Still needed: Holes Tee, ASR Shorts, JAG Sweats, JAG Crewneck, JAG Set,
"Lotus" Tee, "Blossom" Tee, Helia Pendant, Asior Lanyard (the last two
may not need one).

Send them in any form and they go in. The proper home is Shopify's
`custom.model_info` metafield, which the page already reads and
prefers; `MODEL_FIT` in `assets/launch-config.js` is the stand-in until
those are filled.

## 4d. The $6.99 flat shipping rate does not exist

The product-page brief asked for this copy:

> Free US shipping over $50. Under that, it's a flat $6.99.

**The first half shipped. The second half did not, because it is not
true.** Read back from the live delivery profile on 2026-11-09, the US
Domestic zone has:

- `usps` — carrier-calculated, USPS live rate **+15%**, active. This is
  what a customer under $50 is actually charged.
- `Free shipping` — $0.00 at `TOTAL_PRICE >= 50.00`, active.
- `Standard (backup)` — $10.90 (0–1 lb), $19.90 (1–5 lb)
- `Economy (backup)` — $12.90 (0–5 lb), $34.90 (5–70 lb)

There is no $6.99 rate. Printing one would quote a price Shopify will
not charge, and the customer finds out at the payment step — which is
the exact failure `promo-config.js` is written to prevent. So the site
still says the US charge is calculated at checkout.

**To make $6.99 real**, a flat rate at that price has to be created in
the Domestic zone and USPS switched off or priced behind it. Two things
to decide before that:

1. It would be **sold below cost on most orders**. Your own backup
   flats sit at $10.90 and up, which is roughly what USPS quotes for
   these parcels. At $6.99 you absorb the difference on every order
   under $50.
2. It is a **Shopify Admin write**, which this repo never makes on its
   own. Say the word and I will make it, or you make it in Admin and I
   will flip the copy — either way the copy changes the moment the rate
   is real.

## 4e. DROP ACCESS needs three things from you

The drop experience is built, tested and shipped. Three of its
switches are off because turning them on would require something that
does not exist yet. None of these is a code change — each is one
field once the thing behind it is real.

### 1. ~~Pause the popups, then set `AUTO: true`~~ — DONE 2026-11-13

Checked against the Klaviyo API on 2026-11-13: both `UxDQrj` "Email &
SMS Popup" and `Vtp6MG` "SMS" were live, and `klaviyo.js` loads on
every page. With the announcement bar's email ask as well, a
first-time visitor was asked for the same address three ways.

Done at your direction:

| Form | Id | Now |
|---|---|---|
| Email & SMS Popup | `UxDQrj` | **unpublished** — it duplicated the overlay's job |
| SMS | `Vtp6MG` | **left live** — the overlay never asks for a phone number |

And `AUTO: true` in `assets/drop-config.js`, at `ROLLOUT: 0.5` — half
of eligible visitors get the overlay, half get the site exactly as it
was, which is the only way to tell whether it helps.

**If you republish `UxDQrj`, set `AUTO` back to false** or the double
ask comes back. Both are one click.

**Before widening `ROLLOUT`:** compare the `test` bucket's purchase
conversion against `control`, and look at Drop Access Dismissed vs
Drop Access Shown. If dismissals dominate or test converts worse, set
`AUTO: false`.

### 1b. Two more Klaviyo things, one fixed

**FIXED — the Early Access email had an empty coupon box.** The flow
your new YNC waitlist feeds (`TXCdzE` "Early Access", live) sends an
email whose preview reads *"your code's inside. keep it."* and whose
body says *"and 10% off when it's time. / keep this one."* — above a
dotted box containing `{% coupon_code 'VIP' %}`. **There are zero
coupons in this Klaviyo account**, so that tag rendered as nothing:
every person who joined got a promise of a code and an empty box.
Replaced with the literal **ASIORTEN**, which is real in Shopify, is
10% off, and is the only code the site names. Verified by re-rendering
the template: the box reads ASIORTEN and every other block — logo,
copy, dotted border, social icons, unsubscribe — is unchanged. The
template is renamed "Fall Early Access (ASIORTEN 10%)".

**Still open — the SMS List's only flow is a draft.** `UiFFMg` is
double opt-in and its one flow, "Welcome Series - Customer v.
Non-Customer" (`VieNw4`), is draft. So an SMS signup confirms and then
hears nothing. The live `XQDrPD` "SMS Welcome Series with Discount"
is triggered by a metric, not by that list — and it does correctly say
ASIORTEN, which was checked.

### 2. A GA4 Measurement ID

There is no GA4 on this site. No `gtag`, no `dataLayer`, no
`G-XXXXXXXXXX`, no Tag Manager — searched the whole repo on
2026-11-13. The brief asked for GA4 conversion events and the event
layer is built and firing; with no measurement id those events
currently reach Klaviyo and nothing else.

Send a `G-XXXXXXXXXX` and it goes in `ANALYTICS.GA4_MEASUREMENT_ID` in
`assets/drop-config.js`. Nothing else changes — gtag loads itself and
receives the same events, with `send_page_view` off so this
storefront's own pageview is not double-counted.

Events already emitted, each only on a real success:
`Drop Access Shown`, `Drop Drawer Opened`, `Drop Access Dismissed`,
`Drop Product Clicked`, `Drop Waitlist Opened`, `Drop Waitlist Signup`,
`Drop Add To Cart`, `Drop Access CTA`.

### 3. A back-in-stock flow, if you want restock alerts

Still none. All 27 flows listed 2026-11-13; the triggers in use are
Metric, Added to List, Unconfigured and Price Drop. No Back in Stock.

Klaviyo will happily accept a back-in-stock subscription over the API
and store it forever without sending anything — which is exactly what
the old capture did before it was removed. So sold-out pieces in the
drawer offer **first access to the next drop** instead, which the live
Welcome flow answers.

Build a flow triggered by Back in Stock, set it Live, confirm it
sends, then set `RESTOCK_ALERTS: true`.

### Also worth a look

- **"SMS Welcome Series with Discount"** (`XQDrPD`) is **live**. If it
  sends a code other than ASIORTEN, that contradicts the site, which
  says ASIORTEN is the only code. Worth opening.
- **The SMS List's only flow is a draft.** `UiFFMg` is double opt-in
  and its one flow, "Welcome Series - Customer v. Non-Customer"
  (`VieNw4`), is draft. SMS signups confirm and then hear nothing.

### What I could not verify

The sandbox this ran in has no outbound network: `asiorclothing.com`,
`steezdept.com`, `witheredhills.com`, `mnml.la` and every other
external host return no response. So:

- **I did not study the competitor sites.** The design draws on the
  reference measurements already recorded in this repo from earlier
  sessions and on the brand research basis in `CLAUDE.md`, not on
  anything I looked at this week. Any claim that I examined their
  current UI would be false.
- **I could not open the production site.** Everything below was
  verified against a local build serving the real Shopify catalogue
  through a mock, at 1440, 390 and 375. Production needs checking on
  a real device after deploy.

## 5. Policies still out of sync in Shopify Admin

Carried over, still open:

- **Shipping.** `shipping-policy.html` now says the US charge is
  calculated at checkout and that shipping is free over $50. The Shopify
  Admin shipping policy, which is what the checkout footer shows, still
  needs the same wording.
- **Returns.** `/refund-policy.html` says fit and order issues are
  reviewed case by case, replacement first. The Admin policy needs to
  match before checkout displays it. Still undecided: return window,
  condition requirements, who pays return postage, exclusions.

## 6. What could not be verified from here

Not failures — things this environment cannot reach, so nobody should
record them as checked.

- **The live site.** `asiorclothing.com` is blocked by this session's
  network policy (`000`, connection refused by the proxy). Every
  screenshot in this work is a local build with the Storefront API
  mocked. Deployment success was confirmed from Vercel's status, not
  from loading the site.
- **Checkout.** No address, payment, shipping rate or discount was
  exercised at checkout. Rate accuracy, payment methods and discount
  eligibility at the till remain unverified.
- **Klaviyo.** The Klaviyo connector in this session is unauthorized, so
  list membership, consent records and flow status could not be read
  today. The waitlist's email form targets list `TN58zR`; that it
  delivers, and what it sends, needs one check from an account that can
  see it.
- **Withered Hills.** Also blocked by the network policy, so the visual
  comparison the brief asks for was done against the brief's own written
  description of it, not the site.
- **Core Web Vitals field data.** None available. Any performance number
  from here is a lab measurement on a local server and does not predict
  production INP or LCP.

## 7. A note on the test fixture

The local Playwright fixture was found to disagree with Shopify three
times today, each time in a way that invented a defect that did not
exist:

- it gave `helia-pendant` and `jag-lanyard` an option named "Size" with
  the value "Default Title"; Shopify calls that option "Title"
- it marked `jag-lanyard` unavailable; Shopify has it `availableForSale:
  true` at `inventoryQuantity: -5`
- it carries one image each for the Pendant, Crewneck, Set and Sweats,
  where Shopify has two, three, three and five

The first two are fixed. The third is not, so the card hover swap is
under-exercised for those four products in local testing — it works in
production, where the second image exists.

---

## Ad landing URLs (2026-10-28)

Stock read from Shopify today. Best-stocked, every size buyable:

| Product | Units | URL |
|---|---|---|
| ASIOR Polo | 14 | `https://asiorclothing.com/products/scripture-polo.html?utm_source=meta&utm_medium=paid&utm_campaign=fall-sellout&utm_content=scripture-polo` |
| Holes Tee | 10 | `https://asiorclothing.com/products/holes-tee.html?utm_source=meta&utm_medium=paid&utm_campaign=fall-sellout&utm_content=holes-tee` |
| JAG Sweats | 10 | `https://asiorclothing.com/products/jaguar-sweats.html?utm_source=meta&utm_medium=paid&utm_campaign=fall-sellout&utm_content=jaguar-sweats` |

Home and shop:

- `https://asiorclothing.com/?utm_source=meta&utm_medium=paid&utm_campaign=fall-sellout&utm_content=home`
- `https://asiorclothing.com/shop.html?utm_source=meta&utm_medium=paid&utm_campaign=fall-sellout&utm_content=shop`

Note: JAG Sweats is not in the Fall collection, so under a
`fall-sellout` campaign the honest Fall alternatives are ASR Shorts (9)
and JAG Shorts (9). The Helia Pendant has the most units of anything
(15) but it is an accessory, not a piece to lead an ad with.

These UTMs survive the whole way: they are captured first-touch on
landing and written onto the Shopify cart as attributes, so they appear
on the order. Verified end to end against a mocked Storefront API on
2026-10-28 — `cartCreate` carried
`utm_source=instagram, utm_medium=paid, utm_campaign=fall-sellout`.

## Tracking: what the site now does by itself (2026-11-14)

The complaint: Instagram's dashboard said **75 bio-link clicks**,
Shopify said **12**. Here is the whole picture, read back on
2026-11-14.

| source | 30 days | what it actually counts |
|---|---|---|
| Instagram dashboard | 75 clicks | taps on the bio link, before the browser even opens |
| Shopify sessions | 50, **100% "direct"** | only what Shopify's monorail beacon sends |
| Klaviyo Active on Site | 5 | only profiles Klaviyo already knows |
| Vercel | — | every request, at the edge — **not enabled yet** |

None of those numbers is broken. They count different things, and 75
taps was never going to equal 50 sessions: a tap that is cancelled, a
preview that never loads, and one person tapping four times are all
clicks and none is a session.

The real fault was the **100% direct**. Instagram's in-app browser
sends no `Referer` to an external site, and the bio link carries no UTM
tags, so every Instagram visitor arrived looking exactly like somebody
who typed the domain in.

**That part is fixed in code and needs nothing from you.** An in-app
browser announces itself in the User-Agent, so the site now derives the
source from that, falling back to the referrer, and inventing nothing
when there is genuinely no signal. Every derived source is stamped as
derived so it is never confused with a tagged click. See the
**Attribution** section of `CLAUDE.md`.

Two places it shows up:

- **On the order, in Shopify Admin.** Open an order, Additional
  details: `utm_source`, `utm_medium` and `asior_attr` are on it. This
  is the one that matters for revenue — it tells you which channel paid
  for itself.
- **In Klaviyo, as a `Site Visit` metric**, one per session, groupable
  by `source`. This is the visit count Shopify cannot give you.

**Shopify's own session report will keep saying "direct" anyway, and
that is not worth chasing.** A headless storefront does not fire
Shopify's session beacon; Shopify attributes from the checkout, not
from a page view. Read the order, not the session report.

---

## Postscript SMS — to switch on (2026-12-04)

1. Postscript dashboard: confirm the Shopify app is connected to
   `b0vvek-yz.myshopify.com`. Checkout Started / Order Created (the
   abandoned-cart flow) come from there, not from the site. This could
   not be checked from the repo.
2. Keep every Postscript popup **inactive**.
3. Vercel → Project → Settings → Environment Variables: add
   `POSTSCRIPT_SHOP_ID` = `1008234`, scope **Preview** only. Redeploy
   the preview. Check `window.postscript` in the console, and
   `?ps_debug=1` on a product page shows each payload.
4. After review and merge: add the same variable for **Production**,
   redeploy, verify, then activate the popup.
5. Decide whether Postscript replaces or sits beside Klaviyo SMS
   (Klaviyo popup `Vtp6MG`, the gate's SMS field). Add Postscript to
   the privacy policy in Shopify Admin as an SMS provider.

---

## Two things only you can do

### 1. Turn on Vercel Web Analytics — one click

`<script defer src="/_vercel/insights/script.js">` ships on every page
already, but it 404s harmlessly until Web Analytics is enabled:
**Vercel, the project, Analytics, Enable.**

This is the only thing that counts *anonymous* visits at the edge, so
it is immune to the referrer being stripped, to ad blockers, and to the
gate. Until it is on, nothing counts a visitor who does not subscribe
or buy.

### 2. Tag the Instagram bio link

The inference tells you *Instagram*. It cannot tell you *which post*,
and no amount of code can — that information only exists if the link
carries it. So tagging the link is still worth doing, and it also moves
those visitors from "derived" to "measured".

Either point the bio at the link-in-bio page, which stamps them for
you:

    asiorclothing.com/links

or tag the link directly:

    asiorclothing.com/?utm_source=instagram&utm_medium=bio&utm_campaign=bf26

and change `utm_content` per post when you want to tell two posts
apart:

    asiorclothing.com/?utm_source=instagram&utm_medium=bio&utm_campaign=bf26&utm_content=reel-03

A tagged arrival always beats the derived one, and the first tagged
arrival is the one that sticks — so a customer who finds you through a
reel and comes back via a Google search is still credited to the reel.
