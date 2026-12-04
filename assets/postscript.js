/* Postscript storefront events, for a headless shop.

   Loaded only when scripts/build.js stamped the Postscript SDK into the
   head (POSTSCRIPT_SHOP_ID set in Vercel). Without that tag this file
   is never requested; if it is somehow loaded without its shop id it
   does nothing.

   WHAT POSTSCRIPT DOCUMENTS, AND SO WHAT THIS SENDS
   Postscript's headless guide and SDK reference list exactly two
   storefront events for window.postscript.event():
     page_view   -> "Subscriber Viewed Product" automations
     add_to_cart -> "Product Added to Cart" automations
   Nothing else. There is no checkout-started or order-created call in
   the SDK, so none is invented here: checkout runs on Shopify's own
   hosted checkout, and Postscript's Abandoned Cart flow ("Checkout
   Started" trigger, "Order Created" cancellation) is fed from Shopify
   by Postscript's Shopify app, not by this domain.

   HOW
   assets/site.js announces real actions on window.__asiorCommerce /
   the `asior:commerce` event, after they succeed: a product page that
   loaded its live product, and an add that Shopify's cartLinesAdd
   accepted. This file drains what it missed and listens for the rest.

   Every product field comes from one fresh Storefront API lookup by
   handle or variant id, in its own request. Nothing is added to the
   catalogue or cart queries (mixing fields into those has broken the
   site before), and nothing is guessed: if the lookup fails or a
   required field is missing, no event is sent. resource_id and
   variant_id are numbers, as Postscript's docs require.

   WHAT IT NEVER DOES
   - It never calls window.postscript.identify and never sends an email
     address, phone number or any other customer field. Subscribers are
     created only by Postscript's own opt-in (its popup and its TCPA
     language), never by this file.
   - It sends nothing for a visitor with Global Privacy Control on or
     who used the footer's "Your Privacy Choices" opt-out
     (asior_ads_optout), the same rule assets/ads.js follows.
   - It never throws into, delays or awaits the cart. All of it runs
     after the action has already happened, and every failure is silent.

   DUPLICATES
   One initialisation per page (a window flag), one page_view per
   handle per page load, and one add_to_cart per successful add. */
(function () {
  'use strict';
  if (window.__asiorPostscriptInit) return;
  window.__asiorPostscriptInit = true;

  var tag = document.querySelector('script[data-postscript-shop]');
  var SHOP_ID = tag ? String(tag.getAttribute('data-postscript-shop') || '') : '';
  if (!/^\d+$/.test(SHOP_ID)) return;

  /* ?ps_debug=1 logs each payload to the console for this tab, to
     verify a preview by hand. Off by default; it changes nothing that
     is sent. */
  var DEBUG = false;
  try {
    if (/[?&]ps_debug=1\b/.test(location.search)) sessionStorage.setItem('asior_ps_debug', '1');
    DEBUG = sessionStorage.getItem('asior_ps_debug') === '1';
  } catch (e) {}
  function log() {
    if (!DEBUG) return;
    try { console.info.apply(console, ['[postscript]'].concat([].slice.call(arguments))); } catch (e) {}
  }

  function optedOut() {
    try { if (navigator.globalPrivacyControl) return true; } catch (e) {}
    try { if (localStorage.getItem('asior_ads_optout') === '1') return true; } catch (e) {}
    return false;
  }

  /* --- waiting for the SDK ------------------------------------------
     The SDK is async and may finish before or after this deferred file.
     Postscript fires `postscriptReady` on window when it is usable; if
     that already happened, window.postscript.event is there now. If the
     SDK never loads (blocked, offline), waiting callbacks simply never
     run. */
  var waiting = [];
  function sdkReady() {
    return !!(window.postscript && typeof window.postscript.event === 'function');
  }
  function whenReady(fn) {
    if (sdkReady()) { fn(); return; }
    waiting.push(fn);
  }
  window.addEventListener('postscriptReady', function () {
    if (!sdkReady()) return;
    var run = waiting.splice(0);
    for (var i = 0; i < run.length; i++) { try { run[i](); } catch (e) {} }
  });

  /* --- product data, from Shopify only ------------------------------ */
  var PRODUCT_FIELDS = 'id title productType vendor';
  var VARIANT_FIELDS = 'id title sku availableForSale price { amount }';

  function storefront(query, variables) {
    var A = window.Asior;
    if (!A || typeof A.shopifyFetch !== 'function') return Promise.reject(new Error('no storefront client'));
    return A.shopifyFetch(query, variables);
  }

  function numericId(gid) {
    var n = Number(String(gid || '').split('/').pop());
    return Number.isSafeInteger(n) && n > 0 ? n : null;
  }

  /* Postscript's `resource` object. Returns null unless every field
     Postscript needs to match a product is really there. category,
     sku and vendor are optional and sent as null when Shopify has
     none, never filled in. */
  function resource(product, variant) {
    if (!product || !variant) return null;
    var pid = numericId(product.id);
    var vid = numericId(variant.id);
    var amount = variant.price ? Number(variant.price.amount) : NaN;
    if (!pid || !vid || !product.title || !isFinite(amount)) return null;
    return {
      category: product.productType || null,
      product_title: product.title,
      variant_title: variant.title || null,
      price_in_cents: Math.round(amount * 100),
      resource_id: pid,
      resource_type: 'product',
      sku: variant.sku || null,
      variant_id: vid,
      vendor: product.vendor || null,
    };
  }

  function pageTypeOf(url) {
    var path = '';
    try { path = new URL(url).pathname; } catch (e) { path = location.pathname; }
    if (/^\/products\//.test(path) || /\/(product|lanyard)\.html$/.test(path)) return 'product';
    if (/\/cart(\.html)?$/.test(path)) return 'cart';
    if (/^\/collections\//.test(path) || /\/(shop|collection|archive|fall-collection)\.html$/.test(path) || path === '/') return 'collection';
    return 'page';
  }

  function searchParams(url) {
    var out = {};
    try { new URL(url).searchParams.forEach(function (v, k) { out[k] = v; }); } catch (e) {}
    return out;
  }

  function send(name, entry, res) {
    if (!res || optedOut()) return;
    var payload = {
      shop_id: SHOP_ID,
      url: entry.url,
      search_params: searchParams(entry.url),
      page_type: pageTypeOf(entry.url),
      referrer: entry.referrer || '',
      resource: res,
    };
    try {
      window.postscript.event(name, payload);
      log(name, payload);
    } catch (e) { log(name, 'failed', e); }
  }

  /* page_view: Postscript asks for the selected variant, or the first
     in-stock one when none is selected. This storefront never
     preselects a size, so it is always the first in-stock variant (or
     the first variant when all are sold out). */
  var viewed = {};
  function productView(entry) {
    var handle = entry.detail && entry.detail.handle;
    if (!handle || viewed[handle]) return;
    viewed[handle] = true;
    whenReady(function () {
      storefront(
        'query($handle: String!) { product(handle: $handle) { ' + PRODUCT_FIELDS +
        ' variants(first: 100) { nodes { ' + VARIANT_FIELDS + ' } } } }',
        { handle: handle }
      ).then(function (data) {
        var p = data && data.product;
        var nodes = (p && p.variants && p.variants.nodes) || [];
        var v = nodes.filter(function (n) { return n.availableForSale; })[0] || nodes[0];
        send('page_view', entry, resource(p, v));
      }).catch(function (e) { log('page_view lookup failed', e); });
    });
  }

  function addToCart(entry) {
    var id = entry.detail && entry.detail.variantId;
    if (!id) return;
    whenReady(function () {
      storefront(
        'query($id: ID!) { node(id: $id) { ... on ProductVariant { ' + VARIANT_FIELDS +
        ' product { ' + PRODUCT_FIELDS + ' } } } }',
        { id: String(id) }
      ).then(function (data) {
        var v = data && data.node;
        send('add_to_cart', entry, resource(v && v.product, v));
      }).catch(function (e) { log('add_to_cart lookup failed', e); });
    });
  }

  function handle(entry) {
    if (!entry || optedOut()) return;
    if (entry.type === 'product_view') productView(entry);
    else if (entry.type === 'add_to_cart') addToCart(entry);
  }

  var missed = (window.__asiorCommerce || []).slice();
  document.addEventListener('asior:commerce', function (ev) { handle(ev.detail); });
  for (var i = 0; i < missed.length; i++) handle(missed[i]);
})();
