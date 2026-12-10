// WebNex — one data file for all 26 packages.
// OnePage is the gold extra. The other 25 plans sit in the list.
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
      key: "landing", name: "Landing", tag: "Start", price: 99,
      pages: 1, links: 2, images: 5, maps: 0, priority: 0, animation: 0, updates: 0,
      meta: "1 page",
      desc: "One clear page that says what you offer, why it is good and how to reach you.",
      includes: ["1 page", "2 link buttons", "Up to 5 pictures", "Contact block with email", "Files handed over"]
    },
    {
      key: "wedding", name: "Wedding", tag: "Occasion", price: 119,
      pages: 2, links: 4, images: 12, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "The day, the place and the plan, on two calm pages.",
      includes: ["2 pages", "4 link buttons (RSVP, gifts)", "Up to 12 pictures", "Map and directions", "1 update after the day"]
    },
    {
      key: "portfolio", name: "Portfolio", tag: "Personal", price: 139,
      pages: 2, links: 4, images: 12, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "Your work first and your name second, with a gallery that loads fast.",
      includes: ["2 pages", "4 link buttons", "Up to 12 pictures", "Gallery grid", "1 update"]
    },
    {
      key: "starter", name: "Starter", tag: "Business", price: 149,
      pages: 3, links: 4, images: 15, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "1–3 pages",
      desc: "A sharp, simple website for a small business that needs to be found and understood.",
      includes: ["1 to 3 pages", "4 link buttons", "Up to 15 pictures", "Google Maps", "1 update"]
    },
    {
      key: "musician", name: "Musician", tag: "Personal", price: 169,
      pages: 2, links: 6, images: 10, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "Songs, dates and links in one place, made to share from a phone.",
      includes: ["2 pages", "6 link buttons", "Up to 10 pictures", "Release and tour blocks", "1 update"]
    },
    {
      key: "barbershop", name: "Barbershop", tag: "Local", price: 179,
      pages: 2, links: 4, images: 10, maps: 1, priority: 1, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "Hours, services and prices, easy to read on a phone.",
      includes: ["2 pages", "Price list layout", "4 link buttons", "Map and opening hours", "1 update"]
    },
    {
      key: "blog", name: "Blog", tag: "Personal", price: 189,
      pages: 3, links: 3, images: 8, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "A clean home for your writing, with an article list that stays out of the way.",
      includes: ["3 pages", "Article layout", "3 link buttons", "Up to 8 pictures", "1 update"]
    },
    {
      key: "localservice", name: "Local Service", tag: "Local", price: 199,
      pages: 3, links: 5, images: 12, maps: 1, priority: 1, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "For trades and services that people search for before they call.",
      includes: ["3 pages", "5 link buttons", "Up to 12 pictures", "Map and service area", "1 update"]
    },
    {
      key: "event", name: "Event", tag: "Occasion", price: 209,
      pages: 2, links: 6, images: 15, maps: 1, priority: 1, animation: 0, updates: 1,
      meta: "2 pages",
      desc: "One place for when, where and how to join.",
      includes: ["2 pages", "Programme block", "6 link buttons", "Map and ticket links", "1 update"]
    },
    {
      key: "club", name: "Club", tag: "Community", price: 219,
      pages: 3, links: 6, images: 15, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "3 pages",
      desc: "Members, dates and news for your club or association.",
      includes: ["3 pages", "News block", "6 link buttons", "Map and contacts", "2 updates"]
    },
    {
      key: "cafe", name: "Café", tag: "Food", price: 229,
      pages: 3, links: 5, images: 18, maps: 1, priority: 1, animation: 0, updates: 1,
      meta: "3 pages",
      desc: "Coffee, cake and a menu that reads well in a pocket.",
      includes: ["3 pages", "Menu layout", "5 link buttons", "18 pictures", "1 update"]
    },
    {
      key: "salon", name: "Salon", tag: "Local", price: 239,
      pages: 3, links: 6, images: 20, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "3 pages",
      desc: "Services, prices and a gallery that sells the chair.",
      includes: ["3 pages", "Price list layout", "6 link buttons", "20 pictures", "2 updates"]
    },
    {
      key: "business", name: "Business", tag: "Business", price: 249,
      pages: 5, links: 7, images: 25, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4–6 pages",
      desc: "Room for your services, your story and the pages your customers look for.",
      includes: ["4 to 6 pages", "7 link buttons", "Up to 25 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "yoga", name: "Yoga Studio", tag: "Health", price: 259,
      pages: 3, links: 6, images: 22, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "3 pages",
      desc: "A calm site with a timetable that is easy to follow.",
      includes: ["3 pages", "Timetable layout", "6 link buttons", "22 pictures", "2 updates"]
    },
    {
      key: "fitness", name: "Fitness", tag: "Health", price: 269,
      pages: 4, links: 6, images: 24, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      desc: "Classes, coaches and a plan people can start today.",
      includes: ["4 pages", "Class schedule", "6 link buttons", "24 pictures", "2 updates"]
    },
    {
      key: "photographer", name: "Photographer", tag: "Creative", price: 279,
      pages: 3, links: 6, images: 30, maps: 0, priority: 1, animation: 0, updates: 2,
      meta: "3 pages",
      desc: "A gallery that stays out of the way of the pictures.",
      includes: ["3 pages", "Gallery-first layout", "6 link buttons", "Up to 30 pictures", "2 updates"]
    },
    {
      key: "restaurant", name: "Restaurant", tag: "Food", price: 299,
      pages: 4, links: 7, images: 25, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      desc: "Menu, room and booking links in one clear path.",
      includes: ["4 pages", "Menu in two columns", "7 link buttons", "Map and opening hours", "2 updates"]
    },
    {
      key: "clinic", name: "Clinic", tag: "Health", price: 309,
      pages: 4, links: 6, images: 20, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      desc: "Team, services and hours, written to calm people down.",
      includes: ["4 pages", "Team block", "6 link buttons", "Map and opening hours", "2 updates"]
    },
    {
      key: "shop", name: "Shop", tag: "Retail", price: 329,
      pages: 3, links: 8, images: 30, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "3 pages",
      desc: "A catalog window for your products, without a checkout or a database.",
      includes: ["3 pages", "Product catalog layout", "8 link buttons", "Up to 30 pictures", "2 updates"]
    },
    {
      key: "hotel", name: "Hotel", tag: "Travel", price: 349,
      pages: 5, links: 7, images: 35, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "5 pages",
      desc: "Rooms, the house and the booking link, in one path.",
      includes: ["5 pages", "Room gallery", "7 link buttons", "Map and directions", "3 updates"]
    },
    {
      key: "realestate", name: "Real Estate", tag: "Business", price: 369,
      pages: 5, links: 8, images: 30, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "5 pages",
      desc: "Properties, team and viewings, clear and quiet.",
      includes: ["5 pages", "Property list layout", "8 link buttons", "30 pictures", "3 updates"]
    },
    {
      key: "law", name: "Law Office", tag: "Business", price: 379,
      pages: 4, links: 8, images: 18, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "4 pages",
      desc: "Serious, simple pages for advice people can trust.",
      includes: ["4 pages", "Team and cases", "8 link buttons", "18 pictures", "3 updates"]
    },
    {
      key: "premium", name: "Premium", tag: "Business", price: 399,
      pages: 9, links: 10, images: 40, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "7–10 pages",
      desc: "A larger site with more depth, more detail and room for extras.",
      includes: ["7 to 10 pages", "10 link buttons", "Up to 40 pictures", "Custom animation", "3 updates"]
    },
    {
      key: "agency", name: "Agency", tag: "Studio", price: 459,
      pages: 11, links: 12, images: 45, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "11 pages",
      desc: "A full studio site: work, services, team and cases.",
      includes: ["11 pages", "12 link buttons", "45 pictures", "Case study layout", "3 updates"]
    },
    {
      key: "signature", name: "Signature", tag: "Complete", price: 499,
      pages: 13, links: 14, images: 50, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "13 pages",
      desc: "The full site: every page, every detail, one clear handover.",
      includes: ["13 pages", "14 link buttons", "Up to 50 pictures", "Custom animation", "3 updates"]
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
