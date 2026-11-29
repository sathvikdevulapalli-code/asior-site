/* ===================================================================
   Asior — Microsoft Clarity loader.

   Only present in a page's <head> when the build found a valid
   CLARITY_PROJECT_ID in the environment (see scripts/build.js); the id
   arrives on this tag's data-clarity-project attribute, never typed in
   this repo. Clarity only: no Brand Agents, nothing beyond the
   standard tag.

   PRIVACY, the same rules assets/ads.js follows:
   - Global Privacy Control, or the visitor's asior_ads_optout choice
     from the footer's privacy link, means Clarity is never loaded.
   - consentv2 is not called. Clarity then applies its own regional
     default, which for the EEA, UK and Switzerland waits for consent
     before setting cookies. There is no consent banner on this site to
     answer it, so those visitors are recorded cookieless; granting on
     their behalf would be inventing a consent nobody gave.

   MASKING. Clarity masks input contents by default, but the masking
   level is a dashboard setting and can be loosened there. Every form
   and field is therefore marked data-clarity-mask here as well, and the
   gate, popup and quick-view forms that are built by script after load
   are caught by the observer below, so an email or phone number never
   depends on a dashboard toggle.
   =================================================================== */
(function () {
  var tag = document.currentScript;
  var id = tag && tag.getAttribute('data-clarity-project');
  if (!id || !/^[a-z0-9]{6,16}$/i.test(id)) return;
  if (window.__asiorClarity) return; // once per page
  window.__asiorClarity = true;

  try {
    if (navigator.globalPrivacyControl) return;
    if (window.localStorage.getItem('asior_ads_optout') === '1') return;
  } catch (e) { /* storage refused: no stored opt-out to honour */ }

  var SENSITIVE = 'form, input, textarea, select, [data-email-signup], .gate, .gate-core';
  function mask(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(SENSITIVE)) root.setAttribute('data-clarity-mask', 'true');
    if (root.querySelectorAll) {
      var els = root.querySelectorAll(SENSITIVE);
      for (var i = 0; i < els.length; i++) els[i].setAttribute('data-clarity-mask', 'true');
    }
  }
  mask(document.documentElement);
  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      for (var r = 0; r < records.length; r++) {
        var added = records[r].addedNodes;
        for (var n = 0; n < added.length; n++) mask(added[n]);
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  /* Microsoft's standard tracking snippet. */
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', id);
})();
