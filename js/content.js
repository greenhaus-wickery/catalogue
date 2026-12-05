/* =====================================================================
   THE WICKERY — ALL THE WORDS AND PRODUCTS
   ---------------------------------------------------------------------
   Edit the text between the quotes. Keep the quotes and commas.
   Fields ending in _HTML (and product "description") may contain simple
   HTML such as <p>...</p>, <em>...</em>, <strong>...</strong>, <br>.
   Tip: if you need an apostrophe inside "double quotes", that's fine:
   "Santa's favorite". Just don't put a plain " inside "...".
   ===================================================================== */

window.WICKERY_SITE = {
  COMPANY: "GreenHaus",
  COLLECTION: "The Wickery",

  /* Home page: big image at the top */
  HERO_IMAGE: "images/hero.jpg",
  HERO_EYEBROW: "Holiday 2026 · Special Edition Catalog",
  HERO_CTA: "Discover the Collection",

  /* Home page: holiday letter section */
  LETTER_EYEBROW: "Season's Greetings",
  LETTER_TITLE: "A Note from the Maison",
  LETTER_HTML:
    "<p>[Placeholder] Your family's holiday message goes here. A few sentences " +
    "about the year, the people you love, and why this season called for " +
    "an unprecedented commitment to wicker.</p>" +
    "<p>[Placeholder] A second paragraph, if you like. Explain the 24 Days of " +
    "Giving, or simply wish everyone a very merry Christmas.</p>",
  LETTER_SIGNATURE: "With love, The [Family Name] Family",

  /* Home page: the product grid */
  COLLECTION_TITLE: "The Collection",
  COLLECTION_SUBTITLE: "Twenty-Four Days of Giving",

  /* Little pop-up messages for buttons that don't really do anything */
  CART_MESSAGE: "Thank you. This piece is reserved exclusively for the people we love.",
  ICON_MESSAGES: {
    wishlist: "Added to your wish list. Santa has been notified.",
    account: "Your account is managed by the North Pole.",
    cart: "Your bag is empty, but your heart is full."
  },

  /* Product page: extra drop-down sections (same on every product) */
  GIFTING_HTML:
    "<p>Every GreenHaus creation arrives in our signature woven gift basket, " +
    "which is, naturally, also made of wicker.</p>",
  DELIVERY_HTML:
    "<p>Complimentary delivery by sleigh. Returns accepted only in the form " +
    "of hugs.</p>",

  /* Footer */
  FOOTER_COLUMNS: [
    { title: "Help", items: ["Contact a Wicker Advisor", "FAQ", "Care Instructions: Keep Dry"] },
    { title: "Services", items: ["Personalization", "Repairs & Re-Weaving", "Gift Wrapping"] },
    { title: "About GreenHaus", items: ["Our Heritage", "Sustainability", "The Wickery Atelier"] },
    { title: "Season's Greetings", items: ["Merry Christmas and a Happy New Year from all of us."] }
  ],
  FOOTER_LEGAL: "© 2026 GreenHaus. The Wickery is a family holiday card and a parody. Nothing here is for sale."
};


/* =====================================================================
   THE 24 PRODUCTS
   ---------------------------------------------------------------------
   day:         which day of December it appears (don't change these)
   name:        product name
   price:       shown exactly as typed, e.g. "$4,950.00" or "Priceless"
   tagline:     one short line shown on the product page ("" to leave it out)
   description: the main description (HTML allowed)
   details:     bullet points under the description — add or remove lines,
                or [] for none
   images:      photos for this product. The FIRST one is used in the catalog
                grid. List two or more and the product page gets a gallery
                with arrows and thumbnails (see Day 1 for an example).
   ===================================================================== */

window.WICKERY_PRODUCTS = [
  {
    day: 1,
    name: "Comforter",
    price: "$1995",
    tagline: "",
    description: "<p>A comforter never felt so itchy and stiff. Snuggle up with loved ones on the cold winter nights under this luxurious woven comforter filled with shredded hay and horse hair. Sure to be the ultimate fire hazard for the adventurous sleeper, you will wake up feeling exhilarated and refreshed.</p>",
    details: [],
    images: [
      "images/products/wicker-comforter.jpg",
      "images/products/wicker-comforter-2.jpg",
      "images/products/wicker-comforter-3.jpg"
    ]
  },
  {
    day: 2,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-02.jpg"]
  },
  {
    day: 3,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-03.jpg"]
  },
  {
    day: 4,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-04.jpg"]
  },
  {
    day: 5,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-05.jpg"]
  },
  {
    day: 6,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-06.jpg"]
  },
  {
    day: 7,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-07.jpg"]
  },
  {
    day: 8,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-08.jpg"]
  },
  {
    day: 9,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-09.jpg"]
  },
  {
    day: 10,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-10.jpg"]
  },
  {
    day: 11,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-11.jpg"]
  },
  {
    day: 12,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-12.jpg"]
  },
  {
    day: 13,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-13.jpg"]
  },
  {
    day: 14,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-14.jpg"]
  },
  {
    day: 15,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-15.jpg"]
  },
  {
    day: 16,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-16.jpg"]
  },
  {
    day: 17,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-17.jpg"]
  },
  {
    day: 18,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-18.jpg"]
  },
  {
    day: 19,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-19.jpg"]
  },
  {
    day: 20,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-20.jpg"]
  },
  {
    day: 21,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-21.jpg"]
  },
  {
    day: 22,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-22.jpg"]
  },
  {
    day: 23,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-23.jpg"]
  },
  {
    day: 24,
    name: "Product Name",
    price: "$X,XXX.00",
    tagline: "A short one-line teaser for this piece.",
    description: "<p>Product description goes here. Describe the piece, its inspiration, and why no home should be without it.</p>",
    details: ["100% hand-woven wicker", "Dimensions: TBD", "Additional detail"],
    images: ["images/products/day-24.jpg"]
  }
];
