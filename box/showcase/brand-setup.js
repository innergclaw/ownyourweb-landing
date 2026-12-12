/* =====================================================================
   OWNYOURWEB BOX 01 / SHOWCASE: BRAND SETUP FILE
   This is the only file you need to edit. Every word, price, colour,
   link and image on the site comes from here. index.html is the engine.

   Start with the ESSENTIALS block: name, logo, buttons and links,
   and how people buy. Then the six showcase items, then the page sections.

   Text goes between "quotes". Keep the commas. Save, then refresh the page.
   ===================================================================== */
window.SITE = {

  /* ---------- ESSENTIALS ---------- */
  brand: {
    name: "Grind",                 // shown in the giant footer word, and as the logo if no logo image
    logo: "",                      // optional: path to your logo image, e.g. "img/logo.svg" (about 120×32)
    title: "GRIND Coffee Bar",     // browser tab title
    currency: "$",
    legal: "© 2026 Grind coffee bar · a concept brand",
    signoff: "Ground fresh, poured slow",
    concept: true                  // true = demo mode: the bag and signup say nothing is really sent
  },

  // How people act on an item:
  //   "links": each item's button opens its own link (a Stripe, Gumroad,
  //            Shopify, Calendly or booking link, set as `link` on each item)
  //   "bag":   an on-page bag for show. It takes no real orders.
  commerce: { mode: "bag" },

  nav: {
    links: ["Drinks", "Menu", "Beans", "Visit"],   // the four sections, in order
    cta: "Order now",                              // top-right button
    ctaLink: "#counter"                            // where it goes: a section (#counter) or any https:// link
  },

  hero: { label: "Signature drinks", dragHint: "Drag to explore" },

  // The options panel beside each item. Set enabled: false to hide it.
  builder: {
    enabled: true,
    title: "Build yours",
    hint: "Single: gentle. Double: how we drink it. Triple: no plans to sleep.",
    extrasLabel: "Finish",
    addLabel: "Add to bag",        // button label (in "links" mode, e.g. "Buy now" or "Book")
    options: [
      { label: "Size",  default: 1, choices: [["12 oz", 0], ["16 oz", 0.6], ["20 oz", 1.2]] },
      { label: "Milk",  default: 0, choices: [["Whole", 0], ["Oat", 0.7], ["Almond", 0.7]] },
      { label: "Shots", default: 1, choices: [["Single", 0], ["Double", 0.9], ["Triple", 1.8]] },
      { label: "Sweet", default: 1, choices: [["Less", 0], ["Classic", 0], ["Extra", 0]] }
    ]
  },

  /* ---------- THE SIX SHOWCASE ITEMS ----------
     Products, services, courses, menu items: whatever you sell.
     link: where the buy/book button goes in "links" mode. */
  products: [
    {
      word: "Ember", name: "Ember Mocha", kicker: "Chili chocolate mocha",
      tagline: "Dark, hot, a little dangerous.",
      description: "Double espresso folded into 70% dark chocolate, a slow burn of red chili and a cloud of whipped cream on top.",
      notes: ["Dark chocolate", "Red chili", "Smoked salt"], price: 6.25,
      colors: { bg: "#6b1a12", bg2: "#82251a", ink: "#fff1e6", button: "#ffb38a", buttonInk: "#3a0d07" },
      filters: ["hot", "bold", "sweet"],
      extras: [["Extra chili kick", 0.4], ["Chocolate shavings", 0.5], ["Torched marshmallow", 0.6]],
      ingredient: { title: "Red chili & cacao", line: "Sun-dried chilies, 70% cacao, ground the morning we use them." },
      link: "", images: { product: "img/drink-1.webp", ingredient: "img/ing-1.webp", floater: "img/bit-1.webp" }
    },
    {
      word: "Honey", name: "Honeycomb Latte", kicker: "Raw honey oat latte",
      tagline: "Golden, slow and soft.",
      description: "Wildflower honey stirred into silky oat milk over a ristretto, crowned with foam and a shard of real honeycomb.",
      notes: ["Wildflower honey", "Oat milk", "Ristretto"], price: 5.75,
      colors: { bg: "#dca021", bg2: "#e8b23c", ink: "#2b1a04", button: "#2b1a04", buttonInk: "#ffd86b" },
      filters: ["hot", "sweet"],
      extras: [["Extra honey drizzle", 0.4], ["Honeycomb shard", 0.6], ["Cinnamon dust", 0.2]],
      ingredient: { title: "Wildflower honeycomb", line: "Raw comb from hives two valleys over. Never heated." },
      link: "", images: { product: "img/drink-2.webp", ingredient: "img/ing-2.webp", floater: "img/bit-2.webp" }
    },
    {
      word: "Caramel", name: "Salt & Caramel", kicker: "18-hour cold brew",
      tagline: "Cold, deep, salted.",
      description: "Steeped for eighteen hours, poured over ice, finished with sweet cream foam, burnt caramel and flaked sea salt.",
      notes: ["Cold brew", "Burnt caramel", "Sea salt"], price: 5.95,
      colors: { bg: "#b85417", bg2: "#c9651f", ink: "#fff0e2", button: "#2a1207", buttonInk: "#ffd2a8" },
      filters: ["iced", "sweet"],
      extras: [["Extra caramel", 0.5], ["More sea salt", 0.2], ["Vanilla cold foam", 0.7]],
      ingredient: { title: "Burnt caramel", line: "Sugar taken right to the edge, then pulled back with cream." },
      link: "", images: { product: "img/drink-3.webp", ingredient: "img/ing-3.webp", floater: "img/bit-3.webp" }
    },
    {
      word: "Lavender", name: "Lavender Cloud", kicker: "Iced lavender latte",
      tagline: "Soft focus, full flavour.",
      description: "House lavender syrup layered over espresso and cold milk, under a lilac cold foam and a fresh sprig.",
      notes: ["Lavender syrup", "Cold foam", "Espresso"], price: 6.15,
      colors: { bg: "#8b76c6", bg2: "#9a86d2", ink: "#1d1336", button: "#1d1336", buttonInk: "#e6dcff" },
      filters: ["iced", "sweet"],
      extras: [["A bigger cloud", 0.6], ["Honey swirl", 0.4], ["Fresh sprig", 0.3]],
      ingredient: { title: "Fresh lavender", line: "Cut in the morning, steeped into syrup by lunch." },
      link: "", images: { product: "img/drink-4.webp", ingredient: "img/ing-4.webp", floater: "img/bit-4.webp" }
    },
    {
      word: "Matcha", name: "Matcha Eclipse", kicker: "Dirty matcha latte",
      tagline: "Green tea meets black coffee.",
      description: "Ceremonial matcha whisked into milk, with a shot of espresso poured slowly over the top so it bleeds through.",
      notes: ["Ceremonial matcha", "Espresso", "Cold foam"], price: 6.45,
      colors: { bg: "#5d8a2c", bg2: "#6c9a38", ink: "#f2ffe0", button: "#1c2b0a", buttonInk: "#d9f5a8" },
      filters: ["iced", "bold"],
      extras: [["Extra matcha", 0.6], ["Coconut foam", 0.7], ["White chocolate", 0.5]],
      ingredient: { title: "Ceremonial matcha", line: "Stone-ground leaf, whisked by hand, never from a packet." },
      link: "", images: { product: "img/drink-5.webp", ingredient: "img/ing-5.webp", floater: "img/bit-5.webp" }
    },
    {
      word: "Tonic", name: "Midnight Tonic", kicker: "Espresso tonic",
      tagline: "Sharp, sparkling, after dark.",
      description: "Bright tonic over clear ice, a double espresso poured on top and a slice of blood orange to cut through.",
      notes: ["Espresso", "Tonic", "Blood orange"], price: 5.5,
      colors: { bg: "#171213", bg2: "#241c1c", ink: "#f3e9d6", button: "#f3e9d6", buttonInk: "#171213" },
      filters: ["iced", "bold"],
      extras: [["Extra shot", 0.9], ["Rosemary sprig", 0.3], ["Orange bitters", 0.4]],
      ingredient: { title: "Single-origin beans", line: "Roasted every Tuesday, rested five days, ground to order." },
      link: "", images: { product: "img/drink-6.webp", ingredient: "img/ing-6.webp", floater: "img/bit-6.webp" }
    }
  ],

  menu: {
    eyebrow: "The menu · six signatures",
    heading: "On the bar",
    intro: "Every drink starts with beans we roast ourselves on Tuesdays. Pick a mood, or just pick a colour.",
    filters: ["All", "Hot", "Iced", "Sweet", "Bold"],   // each (except All) matches product.filters, lower-case
    exploreLabel: "Explore flavour",
    addLabel: "Add +"
  },

  ingredients: {
    eyebrow: "Ingredients",
    headingTop: "Nothing burnt",
    headingDrip: "goes in."
  },

  story: {
    label: "The grind",
    quote: "Good coffee is a slow thing. Roasted on a Tuesday, ground to order, and worth every minute it takes to pour.",
    aside: "Small-batch roasts from three farms we visit every year. Milk from the dairy down the road, syrups made behind the counter, nothing pumped from a bottle."
  },

  footer: {
    signupLink: "",                // optional: your newsletter signup page (Substack, Mailchimp, Kit…). Empty = on-page demo form
    heading: "Next pour.",
    text: "A new drink lands on the first Friday of every month. Get the recipe card a week early.",
    signupButton: "Count me in",
    teaser: "07 / ??? · still roasting",
    teaserImage: "img/bit-6.webp",
    columns: [
      { label: "Visit",  lines: ["21 Roastery Row", "Harbourside", "Follow the smell of toast"] },
      { label: "Hours",  lines: ["Mon–Thu 7–18", "Fri–Sat 7–22", "Sun 8–16"] },
      { label: "Follow", links: [["Instagram", "https://instagram.com/"], ["TikTok", "https://tiktok.com/"], ["Recipe cards", "#visit"]] }
    ]
  }
};
