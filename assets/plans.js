// WebNex — one data file for all 26 packages.
// OnePage is the gold extra. The other 25 plans use plan names, not job names.
(function () {
  "use strict";

  var onepage = {
    key: "onepage",
    name: "OnePage",
    tag: "Personal",
    price: 7,
    pages: 1,
    links: 3,
    images: 10,
    maps: 0,
    priority: 0,
    animation: 0,
    updates: 0,
    meta: "1 page",
    note: "fixed price",
    gold: true,
    desc: "A personal one-page site: a profile picture, a short text and your links. For you or a few friends, not for a business.",
    includes: [
      "1 static page",
      "3 link buttons",
      "Up to 10 pictures",
      "No updates",
      "Small help to set the site up on GitHub"
    ]
  };

  var plans = [
    {
      key: "landing", name: "Landing", tag: "Entry", price: 99,
      pages: 1, links: 2, images: 5, maps: 0, priority: 0, animation: 0, updates: 0,
      meta: "1 page",
      desc: "One clear page for a new product, a service or a launch.",
      includes: ["1 page", "2 link buttons", "Up to 5 pictures", "Contact block with email", "Files handed over"]
    },
    {
      key: "essential", name: "Essential", tag: "Entry", price: 119,
      pages: 2, links: 3, images: 8, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "A short site with the essential pages and clear contact details.",
      includes: ["2 pages", "3 link buttons", "Up to 8 pictures", "Contact block", "1 update"]
    },
    {
      key: "compact", name: "Compact", tag: "Entry", price: 139,
      pages: 2, links: 4, images: 10, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "A small site with a simple structure and a gallery.",
      includes: ["2 pages", "4 link buttons", "Up to 10 pictures", "Google Maps", "1 update"]
    },
    {
      key: "starter", name: "Starter", tag: "Core", price: 149,
      pages: 3, links: 4, images: 15, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "A sharp, simple site with a clear structure and room to grow.",
      includes: ["3 pages", "4 link buttons", "Up to 15 pictures", "Google Maps", "1 update"]
    },
    {
      key: "starterplus", name: "Starter Plus", tag: "Core", price: 169,
      pages: 3, links: 5, images: 18, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "Starter with more room for pictures, links and text.",
      includes: ["3 pages", "5 link buttons", "Up to 18 pictures", "Google Maps", "1 update"]
    },
    {
      key: "standard", name: "Standard", tag: "Core", price: 179,
      pages: 3, links: 5, images: 20, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "A complete small site with room for services, work and contact.",
      includes: ["3 pages", "5 link buttons", "Up to 20 pictures", "Google Maps", "1 update"]
    },
    {
      key: "standardplus", name: "Standard Plus", tag: "Core", price: 189,
      pages: 4, links: 6, images: 22, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      desc: "Standard with more pages, more pictures and priority delivery.",
      includes: ["4 pages", "6 link buttons", "Up to 22 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "advanced", name: "Advanced", tag: "Extended", price: 199,
      pages: 4, links: 6, images: 24, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      desc: "A site with a longer story and a deeper structure.",
      includes: ["4 pages", "6 link buttons", "Up to 24 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "advancedplus", name: "Advanced Plus", tag: "Extended", price: 219,
      pages: 5, links: 7, images: 26, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      desc: "More pages, more detail and more room for content.",
      includes: ["5 pages", "7 link buttons", "Up to 26 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "professional", name: "Professional", tag: "Extended", price: 229,
      pages: 5, links: 7, images: 28, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      desc: "A complete site with more detail and a fuller structure.",
      includes: ["5 pages", "7 link buttons", "Up to 28 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "professionalplus", name: "Professional Plus", tag: "Extended", price: 239,
      pages: 5, links: 8, images: 30, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      desc: "Professional with more pages and a fuller structure.",
      includes: ["5 pages", "8 link buttons", "Up to 30 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "business", name: "Business", tag: "Business", price: 249,
      pages: 6, links: 8, images: 32, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "6 pages",
      desc: "More pages for your services, your story and your contact details.",
      includes: ["6 pages", "8 link buttons", "Up to 32 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "businessplus", name: "Business Plus", tag: "Business", price: 269,
      pages: 6, links: 9, images: 34, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "6 pages",
      desc: "A larger business site with more pages and more detail.",
      includes: ["6 pages", "9 link buttons", "Up to 34 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "growth", name: "Growth", tag: "Business", price: 279,
      pages: 7, links: 9, images: 36, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "7 pages",
      desc: "A fuller site for a growing offer.",
      includes: ["7 pages", "9 link buttons", "Up to 36 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "growthplus", name: "Growth Plus", tag: "Business", price: 289,
      pages: 7, links: 10, images: 38, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "7 pages",
      desc: "Growth with more pages, links and pictures.",
      includes: ["7 pages", "10 link buttons", "Up to 38 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "scale", name: "Scale", tag: "Large", price: 299,
      pages: 8, links: 10, images: 40, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "8 pages",
      desc: "A large site with a broad structure and room to expand.",
      includes: ["8 pages", "10 link buttons", "Up to 40 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "scaleplus", name: "Scale Plus", tag: "Large", price: 319,
      pages: 8, links: 11, images: 42, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "8 pages",
      desc: "Scale with more pages, links and pictures.",
      includes: ["8 pages", "11 link buttons", "Up to 42 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "studio", name: "Studio", tag: "Large", price: 329,
      pages: 9, links: 11, images: 44, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "9 pages",
      desc: "A larger site with a gallery-first layout.",
      includes: ["9 pages", "11 link buttons", "Up to 44 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "studioplus", name: "Studio Plus", tag: "Large", price: 349,
      pages: 9, links: 12, images: 46, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "9 pages",
      desc: "Studio with more pages and a larger gallery.",
      includes: ["9 pages", "12 link buttons", "Up to 46 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "complete", name: "Complete", tag: "Large", price: 359,
      pages: 10, links: 12, images: 48, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "10 pages",
      desc: "A complete site with every common section in place.",
      includes: ["10 pages", "12 link buttons", "Up to 48 pictures", "Priority delivery", "3 updates"]
    },
    {
      key: "prime", name: "Prime", tag: "Full", price: 369,
      pages: 10, links: 13, images: 50, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "10 pages",
      desc: "A full site with extra motion and a larger gallery.",
      includes: ["10 pages", "13 link buttons", "Up to 50 pictures", "Custom animation", "3 updates"]
    },
    {
      key: "primeplus", name: "Prime Plus", tag: "Full", price: 379,
      pages: 11, links: 13, images: 52, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "11 pages",
      desc: "Prime with more pages and more detail.",
      includes: ["11 pages", "13 link buttons", "Up to 52 pictures", "Custom animation", "3 updates"]
    },
    {
      key: "premium", name: "Premium", tag: "Full", price: 399,
      pages: 12, links: 14, images: 56, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "12 pages",
      desc: "A larger site with more depth and room for extras.",
      includes: ["12 pages", "14 link buttons", "Up to 56 pictures", "Custom animation", "3 updates"]
    },
    {
      key: "signature", name: "Signature", tag: "Full", price: 449,
      pages: 14, links: 16, images: 62, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "14 pages",
      desc: "The full site: every common page, one clear handover.",
      includes: ["14 pages", "16 link buttons", "Up to 62 pictures", "Custom animation", "3 updates"]
    },
    {
      key: "signaturepro", name: "Signature Pro", tag: "Full", price: 499,
      pages: 16, links: 18, images: 68, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "16 pages",
      desc: "The largest set: more pages, more detail, more room.",
      includes: ["16 pages", "18 link buttons", "Up to 68 pictures", "Custom animation", "3 updates"]
    }
  ];

  var extras = {
    page: 25,
    link: 5,
    image: 2,
    map: 5,
    priority: 7,
    animation: 30,
    update: { 1: 5, 2: 8, 3: 12 },
    customBase: 30
  };

  function byKey(key) {
    if (key === "onepage") return onepage;
    for (var i = 0; i < plans.length; i += 1) {
      if (plans[i].key === key) return plans[i];
    }
    return null;
  }

  function formatPrice(value) {
    var rounded = Math.round(Number(value) * 100) / 100;
    return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2);
  }

  function money(value) {
    return "\u20AC" + formatPrice(value);
  }

  window.webnexPlans = {
    onepage: onepage,
    plans: plans,
    all: [onepage].concat(plans),
    extras: extras,
    byKey: byKey,
    formatPrice: formatPrice,
    money: money
  };
})();
