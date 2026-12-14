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

  /* Home page: the band at the top (wicker texture behind the title) */
  HERO_BACKGROUND: "images/wicker-background.jpg",
  HERO_EYEBROW: "Holiday 2026 · Special Edition Catalog",
  HERO_CTA: "Discover the Collection",

  /* Home page: letter section */
  LETTER_EYEBROW: "Season's Greetings",
  LETTER_TITLE: "A Note from the Maison",
  LETTER_HTML:
    "<p>Not since Jonathan Bailey turned into a scarecrow has dried, aggressively-woven " +
    "marsh grass been so hot (sorry, Mr. Skkaarssgåaård, you simply have too many “a”s in your name). Featured at Milan Design Week " +
    "and voted (the most flammable) material of the year, wicker has transcended " +
    "generations and cultures to take its rightful place in couture and luxury goods.</p>" +
    "<p>Once again, GreenHaus has partnered exclusively with the world’s finest design " +
    "houses to offer you a truly unique holiday gifting experience. Each day, a new item " +
    "of <em>haute vannerie</em> revealed, like a gift that refuses to stop giving. Treat yourself " +
    "and your loved ones to the unrivaled fragility and tactile awakening of the most " +
    "coveted material of the season.</p>",
  LETTER_SIGNATURE: "",   // leave empty for no signature

  /* Home page: the product grid */
  COLLECTION_TITLE: "The Collection",
  COLLECTION_SUBTITLE: "Twenty-Four Days of Giving",

  /* Little pop-up messages for buttons that don't really do anything */
  CART_MESSAGE: "Thank you. This item is currently experiencing a high volume of requests. The North Pole elves have been notified.",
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
  // An item can be plain text, or a link: { text: "...", href: "page.html" }
  FOOTER_COLUMNS: [
    { title: "Help", items: ["Contact a Wicker Advisor", "FAQ", "Care Instructions: Keep Dry"] },
    { title: "Services", items: ["Personalization", "Repairs & Re-Weaving", "Gift Wrapping"] },
    { title: "About GreenHaus", items: [{ text: "The Team behind GreenHaus", href: "about.html" }, "Our Heritage", "The Wickery Atelier"] },
    { title: "Season’s Greetings", items: ["Joyful Holidays and Happy New Year!", "With Love,", "Bev, Dan, Joie, and Soleste"] }
  ],
  FOOTER_LEGAL: "© 2026 GreenHaus. The GreenHaus team had enough laughs making The Wickery to justify its existence."
};


/* =====================================================================
   ABOUT US PAGE (about.html)
   ===================================================================== */

window.WICKERY_TEAM = {
  TITLE: "The Team behind GreenHaus",
  // The top of the About Us page uses the same wicker texture as the home page
  // (HERO_BACKGROUND above). The home page shows the four portraits below side by side.
  CLOSING: "Season's greetings from the most unhinged family you know.",

  // "In Remembrance" section near the end of the About Us page
  REMEMBRANCE_TITLE: "In Remembrance",
  REMEMBRANCE_PHOTO: "images/team/grandma-wicker Bev.jpeg",
  REMEMBRANCE_HTML:
    "<p>GreenHaus lost one of its beloved team members this year. Dan’s mom, Nunzia Green, " +
    "passed away over the summer, and we will miss her dearly this holiday season. She was " +
    "the source of many of our traditions and our love of over-the-top celebrations. She was " +
    "the inspiration for most of GreenHaus’ culinary ambitions and the model for our tireless " +
    "work ethic.</p>" +
    "<p>Learn more about her <a href=\"https://nunziagreen.github.io/Obituary/\" target=\"_blank\" rel=\"noopener\">here</a>.</p>",
  MEMBERS: [
    {
      name: "Dan",
      title: "CTO (Chief Transportation Officer)",
      bio: "When not performing his chauffeuring duties, Dan is still researching the beginnings of the universe and uncovering new ways that students cheat on exams. He has recently been asked to coordinate the use of AI for science, good, and wicker.",
      photo: "images/team/dan-wicker Bev.jpeg"
    },
    {
      name: "Bev",
      title: "Chief Architect of Forced Festivity",
      bio: "Bev's start-up began its first clinical trial this year, and now her primary form of exercise is running through airports. She thoroughly enjoyed taking Joie and Soleste to Space Camp in Huntsville, Alabama and family trips to Bryce Canyon, Zion, and Singapore this year, when she was awake.",
      photo: "images/team/bev-wicker Bev.jpeg"
    },
    {
      name: "Joie",
      title: "VP of Product, Chief Shopper",
      bio: "Joie [13] started high school this year and has been playing field hockey and soccer for her school. She had a great science fair year and won a first place at the California State Fair and was named the top 300 in the Thermo Fisher Junior Innovators Challenge. Her project focused on using meta-materials to make herself invisible. Unfortunately, now she is wicker.",
      photo: "images/team/joie-wicker Bev.jpeg"
    },
    {
      name: "Soleste",
      title: "Creative Director",
      bio: "Soleste [10] is now in fourth grade and still loves ALL the music. She recently played “Sweet Child O Mine” for a harp recital and performed a “Rush E” piano duet with an accompanying Rubik's cube solve for her school talent show. She also still plays soccer goalie and loved our summer trip to Singapore because everything was so clean, including the pandas.",
      photo: "images/team/soleste-wicker Bev.jpeg"
    }
  ]
};


/* =====================================================================
   THE 24 PRODUCTS
   ---------------------------------------------------------------------
   day:         which day of December it appears (don't change these)
   name:        product name
   price:       shown exactly as typed, e.g. "$4,950.00" or "Priceless".
                This is the price shown in the catalog grid. "" = no price.
   priceNote:   (optional) small line under the price, e.g. "Sold as a set"
   priceOptions:(optional) extra price lines on the product page, e.g.
                [{ label: "Bidet", price: "$1995" }, ...]
                Leave price as "" for a note line with no price.
   tagline:     one short line shown on the product page ("" to leave it out)
   description: the main description (HTML allowed)
   details:     bullet points under the description, or [] for none
   images:      photos (or .mp4 videos) for this product. The FIRST one is
                used in the catalog grid. List two or more and the product
                page gets a gallery with arrows and thumbnails.
                File names must match EXACTLY, including spaces, capital
                letters and the ending (.jpeg vs .jpg vs .JPG vs .png).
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
    name: "Horn of Plenty",
    price: "$2995",
    tagline: "",
    description: "<p>Nothing signifies wealth and abundance more than a literal cornucopia. The perfect decoration for your holiday table, this oversized horn filled with oversized fruits and vegetables will be the talk of the soiree.</p>",
    priceOptions: [
      { label: "Horn", price: "$2995" },
      { label: "Durian", price: "$600" },
      { label: "[Durian Scent sold separately]", price: "" },
      { label: "Watermelon", price: "$495" },
      { label: "Pumpkin", price: "$495" },
      { label: "Coconut", price: "$515" },
      { label: "Grapes", price: "$315 (ea), $2500 (bunch)" }
    ],
    details: [],
    images: [
      "images/products/hornofplenty1 Bev.jpeg",
      "images/products/hornofplenty2 Bev.jpeg",
      "images/products/hornofplenty3 Bev.jpeg",
      "images/products/hornofplenty4 Bev.jpeg",
      "images/products/hornofplenty5 Bev.jpeg",
      "images/products/hornofplenty6 Bev.jpeg"
    ]
  },
  {
    day: 3,
    name: "GreenHaus x Bösendorfer",
    price: "$1,995,995",
    tagline: "",
    description: "<p>Only GreenHaus could convince Bösendorfer to forego its signature spruce resonance case for sun-cured riverside foliage. This grand piano has a sound unlike any Bösendorfer or any other piano ever made. Exquisite when displayed on the upper deck of a mega-yacht, the sun and sea-spray will age the instrument like a fine wine.</p>",
    details: [],
    images: [
      "images/products/piano1 Bev.jpeg",
      "images/products/piano2 Bev.jpeg",
      "images/products/piano3 Bev.jpeg",
      "images/products/piano4 Bev.jpeg"
    ]
  },
  {
    day: 4,
    name: "GreenHaus x Toto",
    price: "$4995",
    tagline: "",
    description: "<p>Modern elegance meets aerated botanical scaffolding for this one-of-a-kind monolith. Matching bidet sold separately or as a set in Toto’s flagship Washlet / Smart Suite.</p>",
    priceOptions: [
      { label: "One-piece Suite", price: "$4995" },
      { label: "Bidet", price: "$1995" },
      { label: "Washlet / Smart Suite", price: "$10,000" }
    ],
    details: [],
    images: [
      "images/products/toilet1 Bev.jpeg",
      "images/products/toilet2 Bev.jpeg",
      "images/products/toilet3 Bev.jpeg"
    ]
  },
  {
    day: 5,
    name: "Wetsuit",
    price: "$798",
    tagline: "",
    description: "<p>A morning session turns into a spa treatment when splintered plant fibers provide whole-body exfoliation with every paddle. Celebrate the special sportsperson on your list with this classic essential.</p>",
    details: [],
    images: [
      "images/products/wetsuit1 Bev.jpeg",
      "images/products/wetsuit2 Bev.jpeg"
    ]
  },
  {
    day: 6,
    name: "Dry Suit",
    price: "Priceless",
    tagline: "",
    description: "<p>A GreenHaus x Kiton exclusive collaboration, this suit will not be shown on the Fall 2027 runways, nor will it be sold anywhere.</p>",
    details: [],
    images: [
      "images/products/suit1 Bev.jpeg",
      "images/products/suit2 Bev.jpeg"
    ]
  },
  {
    day: 7,
    name: "Hydration Vessel",
    price: "$138",
    tagline: "",
    description: "<p>For the trend-setter on your list, this stylish aqua carafe is expertly designed to hold liquid for at least 45 seconds.</p>",
    details: [],
    images: [
      "images/products/waterbottle1 Bev.jpeg",
      "images/products/waterbottle2 Bev.jpeg",
      "images/products/waterbottle3 Bev.jpeg"
    ]
  },
  {
    day: 8,
    name: "Ski Goggles",
    price: "$699",
    tagline: "",
    description: "<p>When vision and a sense of direction are completely optional, turn to this artisanally-dehydrated eyewear to make a bold statement on the slopes.</p>",
    details: [],
    images: [
      "images/products/ski-goggles1 Bev.jpeg",
      "images/products/ski-goggles2 Bev.jpeg",
      "images/products/ski-goggles3 Bev.jpeg"
    ]
  },
  {
    day: 9,
    name: "GreenHaus x Le Creuset",
    price: "$24,000",
    priceNote: "Sold as a set",
    tagline: "",
    description: "<p>Turn your next holiday roast into a pyrotechnic spectacle with this heirloom culinary ensemble. Hand-woven from micro-batch, wind-dried estuary twigs and paired with 24k gold never-cool handles, this iconic set is sure to become a culinarian’s favorite.</p>",
    details: [],
    images: [
      "images/products/pot Bev.jpeg",
      "images/products/pot2 Bev.jpeg",
      "images/products/pot3 Bev.jpeg"
    ]
  },
  {
    day: 10,
    name: "Field Hockey Stick",
    price: "$595",
    tagline: "",
    description: "<p>For the athlete who loves to challenge themselves, this exquisitely-crafted golf-club-candy-cane will surprise and delight by deconstructing itself after one to three hits.</p>",
    details: [],
    images: [
      "images/products/hockeystick1 Bev.jpeg",
      "images/products/hockeystick2 Bev.jpeg",
      "images/products/hockeystick4 Bev.jpeg",
      "images/products/hockeystick5 Bev.mp4"
    ]
  },
  {
    day: 11,
    name: "GreenHaus F1 Team",
    price: "$485,000,000.00",
    tagline: "",
    description: "<p>A rare opportunity to own a piece of Formula One: a 10% stake in the fastest-weaving team on the grid. Your investment includes exclusive branding rights to the rear wing, guaranteeing exposure both on and off the track. We have yet to lose a race under our new ownership model, so be the first to buy in today! (Past performance is not indicative of future results.)</p>",
    details: [],
    images: [
      "images/products/F1Team1.png",
      "images/products/F1team2.png",
      "images/products/F1Team3.png"
    ]
  },
  {
    day: 12,
    name: "Elevator",
    price: "Made to order",
    tagline: "",
    description: "<p>For the practical yet discerning estate principal, this bespoke private ascenseur features a black-thatched interior made from the finest Fijian palm. Accented with pure gold and Spanish granite, this lift will elevate any manor.</p>",
    details: [],
    images: [
      "images/products/elevator1 Bev.jpeg",
      "images/products/elevator2 Bev.jpeg",
      "images/products/elevator3 Bev.jpeg"
    ]
  },
  {
    // ✏️ PLACEHOLDER PRICE (no price given)
    day: 13,
    name: "GreenHaus x SMEG",
    price: "$8,950",
    tagline: "",
    description:
      "<p>This is the collaboration we’ve all been waiting for! The word itself - SMEG - evokes nothing more than mid-century modern luxury. Absolutely nothing… more… S-M-E-G…</p>" +
      "<p>This all-in-one culinary apparatus combines an espresso machine, coffee maker, milk frother, and ice cream maker. For when breakfast is dessert, dessert is breakfast, and we all need caffeine. The reimagined hamper weave construction makes for a stylish addition to any kitchen, and the butler will enjoy nothing more than cleaning up its adorable, unpredictable hydraulic dispersals.</p>",
    details: [],
    images: [
      "images/products/SMEG1 Bev.jpeg",
      "images/products/SMEG2 Bev.jpeg"
    ]
  },
  {
    day: 14,
    name: "Aquarium",
    price: "$5500",
    tagline: "",
    description: "<p>A truly innovative concept, audaciously executed, this infinite-gallon bespoke marine habitat will never cease to delight and occupy the aquarist on your list.</p>",
    details: [],
    images: [
      "images/products/aquarium1 Bev.jpeg",
      "images/products/aquarium2 Bev.jpeg",
      "images/products/aquarium3 Bev.mp4"
    ]
  },
  {
    day: 15,
    name: "Candle",
    price: "$395",   // ✏️ PLACEHOLDER PRICE (none given in the document)
    tagline: "",
    description:
      "<p>For the most discerning luminovotive aficionado, we combine primordial fire with modern luxury’s ultimate indulgence: the delightful tyranny of endless choice. Ancient wisdom has taught us that the thicker the wicker, the brighter the flicker. Choose the brightness of your candle flicker quicker with wicker reeds of varying gauges, an unparalleled offering that only GreenHaus can extend. If the wicker-pickers on your list continue to bicker about which reed thickness to choose, refer to the fundamental wicker-flicker law:</p>" +
      "<div class=\"equation\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTYiIGhlaWdodD0iNDMiIHZpZXdCb3g9IjAgLTE2NDYuOCAxMTgwMi4zIDI1OTYuMyIgcm9sZT0iaW1nIj48ZyBzdHJva2U9IiMxOTExMGIiIGZpbGw9IiMxOTExMGIiIHN0cm9rZS13aWR0aD0iMCIgdHJhbnNmb3JtPSJzY2FsZSgxLC0xKSI+PGcgZGF0YS1tbWwtbm9kZT0ibWF0aCI+PGcgZGF0YS1tbWwtbm9kZT0ibXN1YiI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiPjxwYXRoIGRhdGEtYz0iMUQ0MzkiIGQ9Ik00OCAxUTMxIDEgMzEgMTFRMzEgMTMgMzQgMjVRMzggNDEgNDIgNDNUNjUgNDZROTIgNDYgMTI1IDQ5UTEzOSA1MiAxNDQgNjFRMTQ2IDY2IDIxNSAzNDJUMjg1IDYyMlEyODUgNjI5IDI4MSA2MjlRMjczIDYzMiAyMjggNjM0SDE5N1ExOTEgNjQwIDE5MSA2NDJUMTkzIDY1OVExOTcgNjc2IDIwMyA2ODBINzQyUTc0OSA2NzYgNzQ5IDY2OVE3NDkgNjY0IDczNiA1NTdUNzIyIDQ0N1E3MjAgNDQwIDcwMiA0NDBINjkwUTY4MyA0NDUgNjgzIDQ1M1E2ODMgNDU0IDY4NiA0NzdUNjg5IDUzMFE2ODkgNTYwIDY4MiA1NzlUNjYzIDYxMFQ2MjYgNjI2VDU3NSA2MzNUNTAzIDYzNEg0ODBRMzk4IDYzMyAzOTMgNjMxUTM4OCA2MjkgMzg2IDYyM1EzODUgNjIyIDM1MiA0OTJMMzIwIDM2M0gzNzVRMzc4IDM2MyAzOTggMzYzVDQyNiAzNjRUNDQ4IDM2N1Q0NzIgMzc0VDQ4OSAzODZRNTAyIDM5OCA1MTEgNDE5VDUyNCA0NTdUNTI5IDQ3NVE1MzIgNDgwIDU0OCA0ODBINTYwUTU2NyA0NzUgNTY3IDQ3MFE1NjcgNDY3IDUzNiAzMzlUNTAyIDIwN1E1MDAgMjAwIDQ4MiAyMDBINDcwUTQ2MyAyMDYgNDYzIDIxMlE0NjMgMjE1IDQ2OCAyMzRUNDczIDI3NFE0NzMgMzAzIDQ1MyAzMTBUMzY0IDMxN0gzMDlMMjc3IDE5MFEyNDUgNjYgMjQ1IDYwUTI0NSA0NiAzMzQgNDZIMzU5UTM2NSA0MCAzNjUgMzlUMzYzIDE5UTM1OSA2IDM1MyAwSDMzNlEyOTUgMiAxODUgMlExMjAgMiA4NiAyVDQ4IDFaIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9IlRlWEF0b20iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY3NiwtMTUwKSBzY2FsZSgwLjcwNykiIGRhdGEtbWp4LXRleGNsYXNzPSJPUkQiPjxnIGRhdGEtbW1sLW5vZGU9Im10ZXh0Ij48cGF0aCBkYXRhLWM9IjY5IiBkPSJNNjkgNjA5UTY5IDYzNyA4NyA2NTNUMTMxIDY2OVExNTQgNjY3IDE3MSA2NTJUMTg4IDYwOVExODggNTc5IDE3MSA1NjRUMTI5IDU0OVExMDQgNTQ5IDg3IDU2NFQ2OSA2MDlaTTI0NyAwUTIzMiAzIDE0MyAzUTEzMiAzIDEwNiAzVDU2IDFMMzQgMEgyNlY0Nkg0MlE3MCA0NiA5MSA0OVExMDAgNTMgMTAyIDYwVDEwNCAxMDJWMjA1VjI5M1ExMDQgMzQ1IDEwMiAzNTlUODggMzc4UTc0IDM4NSA0MSAzODVIMzBWNDA4UTMwIDQzMSAzMiA0MzFMNDIgNDMyUTUyIDQzMyA3MCA0MzRUMTA2IDQzNlExMjMgNDM3IDE0MiA0MzhUMTcxIDQ0MVQxODIgNDQySDE4NVY2MlExOTAgNTIgMTk3IDUwVDIzMiA0NkgyNTVWMEgyNDdaIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2RSIgZD0iTTQxIDQ2SDU1UTk0IDQ2IDEwMiA2MFY2OFExMDIgNzcgMTAyIDkxVDEwMiAxMjJUMTAzIDE2MVQxMDMgMjAzUTEwMyAyMzQgMTAzIDI2OVQxMDIgMzI4VjM1MVE5OSAzNzAgODggMzc2VDQzIDM4NUgyNVY0MDhRMjUgNDMxIDI3IDQzMUwzNyA0MzJRNDcgNDMzIDY1IDQzNFQxMDIgNDM2UTExOSA0MzcgMTM4IDQzOFQxNjcgNDQxVDE3OCA0NDJIMTgxVjQwMlExODEgMzY0IDE4MiAzNjRUMTg3IDM2OVQxOTkgMzg0VDIxOCA0MDJUMjQ3IDQyMVQyODUgNDM3UTMwNSA0NDIgMzM2IDQ0MlE0NTAgNDM4IDQ2MyAzMjlRNDY0IDMyMiA0NjQgMTkwVjEwNFE0NjQgNjYgNDY2IDU5VDQ3NyA0OVE0OTggNDYgNTI2IDQ2SDU0MlYwSDUzNEw1MTAgMVE0ODcgMiA0NjAgMlQ0MjIgM1EzMTkgMyAzMTAgMEgzMDJWNDZIMzE4UTM3OSA0NiAzNzkgNjJRMzgwIDY0IDM4MCAyMDBRMzc5IDMzNSAzNzggMzQzUTM3MiAzNzEgMzU4IDM4NVQzMzQgNDAyVDMwOCA0MDRRMjYzIDQwNCAyMjkgMzcwUTIwMiAzNDMgMTk1IDMxNVQxODcgMjMyVjE2OFYxMDhRMTg3IDc4IDE4OCA2OFQxOTEgNTVUMjAwIDQ5UTIyMSA0NiAyNDkgNDZIMjY1VjBIMjU3TDIzNCAxUTIxMCAyIDE4MyAyVDE0NSAzUTQyIDMgMzMgMEgyNVY0Nkg0MVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3OCwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNzQiIGQ9Ik0yNyA0MjJRODAgNDI2IDEwOSA0NzhUMTQxIDYwMFY2MTVIMTgxVjQzMUgzMTZWMzg1SDE4MVYyNDFRMTgyIDExNiAxODIgMTAwVDE4OSA2OFEyMDMgMjkgMjM4IDI5UTI4MiAyOSAyOTIgMTAwUTI5MyAxMDggMjkzIDE0NlYxODFIMzMzVjE0NlYxMzRRMzMzIDU3IDI5MSAxN1EyNjQgLTEwIDIyMSAtMTBRMTg3IC0xMCAxNjIgMlQxMjQgMzNUMTA1IDY4VDk4IDEwMFE5NyAxMDcgOTcgMjQ4VjM4NUgxOFY0MjJIMjdaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MzQsMCkiPjwvcGF0aD48L2c+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTg2OC42LDApIj48cGF0aCBkYXRhLWM9IjNEIiBkPSJNNTYgMzQ3UTU2IDM2MCA3MCAzNjdINzA3UTcyMiAzNTkgNzIyIDM0N1E3MjIgMzM2IDcwOCAzMjhMMzkwIDMyN0g3MlE1NiAzMzIgNTYgMzQ3Wk01NiAxNTNRNTYgMTY4IDcyIDE3M0g3MDhRNzIyIDE2MyA3MjIgMTUzUTcyMiAxNDAgNzA3IDEzM0g3MFE1NiAxNDAgNTYgMTUzWiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtc3VwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTI0LjMsMCkiPjxnIGRhdGEtbW1sLW5vZGU9Im1yb3ciPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC0wLjUpIj48cGF0aCBkYXRhLWM9IjI4IiBkPSJNNzAxIC05NDBRNzAxIC05NDMgNjk1IC05NDlINjY0UTY2MiAtOTQ3IDYzNiAtOTIyVDU5MSAtODc5VDUzNyAtODE4VDQ3NSAtNzM3VDQxMiAtNjM2VDM1MCAtNTExVDI5NSAtMzYyVDI1MCAtMTg2VDIyMSAxN1QyMDkgMjUxUTIwOSA5NjIgNTczIDEzNjFRNTk2IDEzODYgNjE2IDE0MDVUNjQ5IDE0MzdUNjY0IDE0NTBINjk1UTcwMSAxNDQ0IDcwMSAxNDQxUTcwMSAxNDM2IDY4MSAxNDE1VDYyOSAxMzU2VDU1NyAxMjYxVDQ3NiAxMTE4VDQwMCA5MjdUMzQwIDY3NVQzMDggMzU5UTMwNiAzMjEgMzA2IDI1MFEzMDYgLTEzOSA0MDAgLTQzMFQ2OTAgLTkyNFE3MDEgLTkzNiA3MDEgLTk0MFoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibWZyYWMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDczNiwwKSI+PGcgZGF0YS1tbWwtbm9kZT0ibXN1YiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDcxLjMsNjc2KSI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiPjxwYXRoIGRhdGEtYz0iMUQ0NEEiIGQ9Ik00MzYgNjgzUTQ1MCA2ODMgNDg2IDY4MlQ1NTMgNjgwUTYwNCA2ODAgNjM4IDY4MVQ2NzcgNjgyUTY5NSA2ODIgNjk1IDY3NFE2OTUgNjcwIDY5MiA2NTlRNjg3IDY0MSA2ODMgNjM5VDY2MSA2MzdRNjM2IDYzNiA2MjEgNjMyVDYwMCA2MjRUNTk3IDYxNVE1OTcgNjAzIDYxMyAzNzdUNjI5IDEzOEw2MzEgMTQxUTYzMyAxNDQgNjM3IDE1MVQ2NDkgMTcwVDY2NiAyMDBUNjkwIDI0MVQ3MjAgMjk1VDc1OSAzNjJRODYzIDU0NiA4NzcgNTcyVDg5MiA2MDRRODkyIDYxOSA4NzMgNjI4VDgzMSA2MzdRODE3IDYzNyA4MTcgNjQ3UTgxNyA2NTAgODE5IDY2MFE4MjMgNjc2IDgyNSA2NzlUODM5IDY4MlE4NDIgNjgyIDg1NiA2ODJUODk1IDY4MlQ5NDkgNjgxUTEwMTUgNjgxIDEwMzQgNjgzUTEwNDggNjgzIDEwNDggNjcyUTEwNDggNjY2IDEwNDUgNjU1VDEwMzggNjQwVDEwMjggNjM3UTEwMDYgNjM3IDk4OCA2MzFUOTU4IDYxN1Q5MzkgNjAwVDkyNyA1ODRMOTIzIDU3OEw3NTQgMjgyUTU4NiAtMTQgNTg1IC0xNVE1NzkgLTIyIDU2MSAtMjJRNTQ2IC0yMiA1NDIgLTE3UTUzOSAtMTQgNTIzIDIyOVQ1MDYgNDgwTDQ5NCA0NjJRNDcyIDQyNSAzNjYgMjM5UTIyMiAtMTMgMjIwIC0xNVQyMTUgLTE5UTIxMCAtMjIgMTk3IC0yMlExNzggLTIyIDE3NiAtMTVRMTc2IC0xMiAxNTQgMzA0VDEzMSA2MjJRMTI5IDYzMSAxMjEgNjMzVDgyIDYzN0g1OFE1MSA2NDQgNTEgNjQ4UTUyIDY3MSA2NCA2ODNINzZRMTE4IDY4MCAxNzYgNjgwUTMwMSA2ODAgMzEzIDY4M0gzMjNRMzI5IDY3NyAzMjkgNjc0VDMyNyA2NTZRMzIyIDY0MSAzMTggNjM3SDI5N1EyMzYgNjM0IDIzMiA2MjBRMjYyIDE2MCAyNjYgMTM2TDUwMSA1NTBMNDk5IDU4N1E0OTYgNjI5IDQ4OSA2MzJRNDgzIDYzNiA0NDcgNjM3UTQyOCA2MzcgNDIyIDYzOVQ0MTYgNjQ4UTQxNiA2NTAgNDE4IDY2MFE0MTkgNjY0IDQyMCA2NjlUNDIxIDY3NlQ0MjQgNjgwVDQyOCA2ODJUNDM2IDY4M1oiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTc3LC0xNTApIHNjYWxlKDAuNzA3KSIgZGF0YS1tangtdGV4Y2xhc3M9Ik9SRCI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiPjxwYXRoIGRhdGEtYz0iMUQ0NjEiIGQ9Ik0yNiAzODVRMTkgMzkyIDE5IDM5NVExOSAzOTkgMjIgNDExVDI3IDQyNVEyOSA0MzAgMzYgNDMwVDg3IDQzMUgxNDBMMTU5IDUxMVExNjIgNTIyIDE2NiA1NDBUMTczIDU2NlQxNzkgNTg2VDE4NyA2MDNUMTk3IDYxNVQyMTEgNjI0VDIyOSA2MjZRMjQ3IDYyNSAyNTQgNjE1VDI2MSA1OTZRMjYxIDU4OSAyNTIgNTQ5VDIzMiA0NzBMMjIyIDQzM1EyMjIgNDMxIDI3MiA0MzFIMzIzUTMzMCA0MjQgMzMwIDQyMFEzMzAgMzk4IDMxNyAzODVIMjEwTDE3NCAyNDBRMTM1IDgwIDEzNSA2OFExMzUgMjYgMTYyIDI2UTE5NyAyNiAyMzAgNjBUMjgzIDE0NFEyODUgMTUwIDI4OCAxNTFUMzAzIDE1M0gzMDdRMzIyIDE1MyAzMjIgMTQ1UTMyMiAxNDIgMzE5IDEzM1EzMTQgMTE3IDMwMSA5NVQyNjcgNDhUMjE2IDZUMTU1IC0xMVExMjUgLTExIDk4IDRUNTkgNTZRNTcgNjQgNTcgODNWMTAxTDkyIDI0MVExMjcgMzgyIDEyOCAzODNRMTI4IDM4NSA3NyAzODVIMjZaIj48L3BhdGg+PC9nPjwvZz48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibXN1YiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjIwLC02ODYpIj48ZyBkYXRhLW1tbC1ub2RlPSJtaSI+PHBhdGggZGF0YS1jPSIxRDZGRiIgZD0iTTE5NSA2MDlRMTk1IDY1NiAyMjcgNjg2VDMwMiA3MTdRMzE5IDcxNiAzNTEgNzA5VDQwNyA2OTdUNDMzIDY5MFE0NTEgNjgyIDQ1MSA2NjJRNDUxIDY0NCA0MzggNjI4VDQwMyA2MTJRMzgyIDYxMiAzNDggNjQxVDI4OCA2NzFUMjQ5IDY1N1QyMzUgNjI4UTIzNSA1ODQgMzM0IDQ2M1E0MDEgMzc5IDQwMSAyOTJRNDAxIDE2OSAzNDAgODBUMjA1IC0xMEgxOThRMTI3IC0xMCA4MyAzNlQzNiAxNTNRMzYgMjg2IDE1MSAzODJRMTkxIDQxMyAyNTIgNDM0UTI1MiA0MzUgMjQ1IDQ0OVQyMzAgNDgxVDIxNCA1MjFUMjAxIDU2NlQxOTUgNjA5Wk0xMTIgMTMwUTExMiA4MyAxMzYgNTVUMjA0IDI3UTIzMyAyNyAyNTYgNTFUMjkxIDExMVQzMDkgMTc4VDMxNiAyMzJRMzE2IDI2NyAzMDkgMjk4VDI5NSAzNDRUMjY5IDQwMEwyNTkgMzk2UTIxNSAzODEgMTgzIDM0MlQxMzcgMjU2VDExOCAxNzlUMTEyIDEzMFoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDc3LC0xNTApIHNjYWxlKDAuNzA3KSIgZGF0YS1tangtdGV4Y2xhc3M9Ik9SRCI+PGcgZGF0YS1tbWwtbm9kZT0ibXRleHQiPjxwYXRoIGRhdGEtYz0iNzQiIGQ9Ik0yNyA0MjJRODAgNDI2IDEwOSA0NzhUMTQxIDYwMFY2MTVIMTgxVjQzMUgzMTZWMzg1SDE4MVYyNDFRMTgyIDExNiAxODIgMTAwVDE4OSA2OFEyMDMgMjkgMjM4IDI5UTI4MiAyOSAyOTIgMTAwUTI5MyAxMDggMjkzIDE0NlYxODFIMzMzVjE0NlYxMzRRMzMzIDU3IDI5MSAxN1EyNjQgLTEwIDIyMSAtMTBRMTg3IC0xMCAxNjIgMlQxMjQgMzNUMTA1IDY4VDk4IDEwMFE5NyAxMDcgOTcgMjQ4VjM4NUgxOFY0MjJIMjdaIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2OCIgZD0iTTQxIDQ2SDU1UTk0IDQ2IDEwMiA2MFY2OFExMDIgNzcgMTAyIDkxVDEwMiAxMjRUMTAyIDE2N1QxMDMgMjE3VDEwMyAyNzJUMTAzIDMyOVExMDMgMzY2IDEwMyA0MDdUMTAzIDQ4MlQxMDIgNTQyVDEwMiA1ODZUMTAyIDYwM1E5OSA2MjIgODggNjI4VDQzIDYzN0gyNVY2NjBRMjUgNjgzIDI3IDY4M0wzNyA2ODRRNDcgNjg1IDY2IDY4NlQxMDMgNjg4UTEyMCA2ODkgMTQwIDY5MFQxNzAgNjkzVDE4MSA2OTRIMTg0VjM2N1EyNDQgNDQyIDMyOCA0NDJRNDUxIDQ0MiA0NjMgMzI5UTQ2NCAzMjIgNDY0IDE5MFYxMDRRNDY0IDY2IDQ2NiA1OVQ0NzcgNDlRNDk4IDQ2IDUyNiA0Nkg1NDJWMEg1MzRMNTEwIDFRNDg3IDIgNDYwIDJUNDIyIDNRMzE5IDMgMzEwIDBIMzAyVjQ2SDMxOFEzNzkgNDYgMzc5IDYyUTM4MCA2NCAzODAgMjAwUTM3OSAzMzUgMzc4IDM0M1EzNzIgMzcxIDM1OCAzODVUMzM0IDQwMlQzMDggNDA0UTI2MyA0MDQgMjI5IDM3MFEyMDIgMzQzIDE5NSAzMTVUMTg3IDIzMlYxNjhWMTA4UTE4NyA3OCAxODggNjhUMTkxIDU1VDIwMCA0OVEyMjEgNDYgMjQ5IDQ2SDI2NVYwSDI1N0wyMzQgMVEyMTAgMiAxODMgMlQxNDUgM1E0MiAzIDMzIDBIMjVWNDZINDFaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzODksMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjY5IiBkPSJNNjkgNjA5UTY5IDYzNyA4NyA2NTNUMTMxIDY2OVExNTQgNjY3IDE3MSA2NTJUMTg4IDYwOVExODggNTc5IDE3MSA1NjRUMTI5IDU0OVExMDQgNTQ5IDg3IDU2NFQ2OSA2MDlaTTI0NyAwUTIzMiAzIDE0MyAzUTEzMiAzIDEwNiAzVDU2IDFMMzQgMEgyNlY0Nkg0MlE3MCA0NiA5MSA0OVExMDAgNTMgMTAyIDYwVDEwNCAxMDJWMjA1VjI5M1ExMDQgMzQ1IDEwMiAzNTlUODggMzc4UTc0IDM4NSA0MSAzODVIMzBWNDA4UTMwIDQzMSAzMiA0MzFMNDIgNDMyUTUyIDQzMyA3MCA0MzRUMTA2IDQzNlExMjMgNDM3IDE0MiA0MzhUMTcxIDQ0MVQxODIgNDQySDE4NVY2MlExOTAgNTIgMTk3IDUwVDIzMiA0NkgyNTVWMEgyNDdaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NDUsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjZFIiBkPSJNNDEgNDZINTVROTQgNDYgMTAyIDYwVjY4UTEwMiA3NyAxMDIgOTFUMTAyIDEyMlQxMDMgMTYxVDEwMyAyMDNRMTAzIDIzNCAxMDMgMjY5VDEwMiAzMjhWMzUxUTk5IDM3MCA4OCAzNzZUNDMgMzg1SDI1VjQwOFEyNSA0MzEgMjcgNDMxTDM3IDQzMlE0NyA0MzMgNjUgNDM0VDEwMiA0MzZRMTE5IDQzNyAxMzggNDM4VDE2NyA0NDFUMTc4IDQ0MkgxODFWNDAyUTE4MSAzNjQgMTgyIDM2NFQxODcgMzY5VDE5OSAzODRUMjE4IDQwMlQyNDcgNDIxVDI4NSA0MzdRMzA1IDQ0MiAzMzYgNDQyUTQ1MCA0MzggNDYzIDMyOVE0NjQgMzIyIDQ2NCAxOTBWMTA0UTQ2NCA2NiA0NjYgNTlUNDc3IDQ5UTQ5OCA0NiA1MjYgNDZINTQyVjBINTM0TDUxMCAxUTQ4NyAyIDQ2MCAyVDQyMiAzUTMxOSAzIDMxMCAwSDMwMlY0NkgzMThRMzc5IDQ2IDM3OSA2MlEzODAgNjQgMzgwIDIwMFEzNzkgMzM1IDM3OCAzNDNRMzcyIDM3MSAzNTggMzg1VDMzNCA0MDJUMzA4IDQwNFEyNjMgNDA0IDIyOSAzNzBRMjAyIDM0MyAxOTUgMzE1VDE4NyAyMzJWMTY4VjEwOFExODcgNzggMTg4IDY4VDE5MSA1NVQyMDAgNDlRMjIxIDQ2IDI0OSA0NkgyNjVWMEgyNTdMMjM0IDFRMjEwIDIgMTgzIDJUMTQ1IDNRNDIgMyAzMyAwSDI1VjQ2SDQxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIyMywwKSI+PC9wYXRoPjwvZz48L2c+PC9nPjxyZWN0IHdpZHRoPSIxOTg0LjkiIGhlaWdodD0iNjAiIHg9IjEyMCIgeT0iMjIwIj48L3JlY3Q+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTYwLjksMCkgdHJhbnNsYXRlKDAgLTAuNSkiPjxwYXRoIGRhdGEtYz0iMjkiIGQ9Ik0zNCAxNDM4UTM0IDE0NDYgMzcgMTQ0OFQ1MCAxNDUwSDU2SDcxUTczIDE0NDggOTkgMTQyM1QxNDQgMTM4MFQxOTggMTMxOVQyNjAgMTIzOFQzMjMgMTEzN1QzODUgMTAxM1Q0NDAgODY0VDQ4NSA2ODhUNTE0IDQ4NVQ1MjYgMjUxUTUyNiAxMzQgNTE5IDUzUTQ3MiAtNTE5IDE2MiAtODYwUTEzOSAtODg1IDExOSAtOTA0VDg2IC05MzZUNzEgLTk0OUg1NlE0MyAtOTQ5IDM5IC05NDdUMzQgLTkzN1E4OCAtODgzIDE0MCAtODEzUTQyOCAtNDMwIDQyOCAyNTFRNDI4IDQ1MyA0MDIgNjI4VDMzOCA5MjJUMjQ1IDExNDZUMTQ1IDEzMDlUNDYgMTQyNVE0NCAxNDI3IDQyIDE0MjlUMzkgMTQzM1QzNiAxNDM2TDM0IDE0MzhaIj48L3BhdGg+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJUZVhBdG9tIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNzI5LjksMTE3Ni42KSBzY2FsZSgwLjcwNykiIGRhdGEtbWp4LXRleGNsYXNzPSJPUkQiPjxnIGRhdGEtbW1sLW5vZGU9Im1uIj48cGF0aCBkYXRhLWM9IjMzIiBkPSJNMTI3IDQ2M1ExMDAgNDYzIDg1IDQ4MFQ2OSA1MjRRNjkgNTc5IDExNyA2MjJUMjMzIDY2NVEyNjggNjY1IDI3NyA2NjRRMzUxIDY1MiAzOTAgNjExVDQzMCA1MjJRNDMwIDQ3MCAzOTYgNDIxVDMwMiAzNTBMMjk5IDM0OFEyOTkgMzQ3IDMwOCAzNDVUMzM3IDMzNlQzNzUgMzE1UTQ1NyAyNjIgNDU3IDE3NVE0NTcgOTYgMzk1IDM3VDIzOCAtMjJRMTU4IC0yMiAxMDAgMjFUNDIgMTMwUTQyIDE1OCA2MCAxNzVUMTA1IDE5M1ExMzMgMTkzIDE1MSAxNzVUMTY5IDEzMFExNjkgMTE5IDE2NiAxMTBUMTU5IDk0VDE0OCA4MlQxMzYgNzRUMTI2IDcwVDExOCA2N0wxMTQgNjZRMTY1IDIxIDIzOCAyMVEyOTMgMjEgMzIxIDc0UTMzOCAxMDcgMzM4IDE3NVYxOTVRMzM4IDI5MCAyNzQgMzIyUTI1OSAzMjggMjEzIDMyOUwxNzEgMzMwTDE2OCAzMzJRMTY2IDMzNSAxNjYgMzQ4UTE2NiAzNjYgMTc0IDM2NlEyMDIgMzY2IDIzMiAzNzFRMjY2IDM3NiAyOTQgNDEzVDMyMiA1MjVWNTMzUTMyMiA1OTAgMjg3IDYxMlEyNjUgNjI2IDI0MCA2MjZRMjA4IDYyNiAxODEgNjE1VDE0MyA1OTJUMTMyIDU4MEgxMzVRMTM4IDU3OSAxNDMgNTc4VDE1MyA1NzNUMTY1IDU2NlQxNzUgNTU1VDE4MyA1NDBUMTg2IDUyMFExODYgNDk4IDE3MiA0ODFUMTI3IDQ2M1oiPjwvcGF0aD48L2c+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzI4MC4xLDApIj48cGF0aCBkYXRhLWM9IjIyQzUiIGQ9Ik03OCAyNTBRNzggMjc0IDk1IDI5MlQxMzggMzEwUTE2MiAzMTAgMTgwIDI5NFQxOTkgMjUxUTE5OSAyMjYgMTgyIDIwOFQxMzkgMTkwVDk2IDIwN1Q3OCAyNTBaIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1zdWIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDc3ODAuMywwKSI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiPjxwYXRoIGRhdGEtYz0iM0E2IiBkPSJNMzEyIDYyMlEzMTAgNjIzIDMwNyA2MjVUMzAzIDYyOVQyOTcgNjMxVDI4NiA2MzRUMjcwIDYzNVQyNDYgNjM2VDIxMSA2MzdIMTg0VjY4M0gxOTZRMjIwIDY4MCAzNjEgNjgwVDUyNiA2ODNINTM4VjYzN0g1MTFRNDY4IDYzNyA0NDcgNjM1VDQyMiA2MzFUNDExIDYyMlY1MzNMNDI1IDUzMVE1MjUgNTE5IDU5NSA0NjZUNjY1IDM0MlE2NjUgMzAxIDY0MiAyNjdUNTgzIDIwOVQ1MDYgMTcyVDQyNSAxNTJMNDExIDE1MFY2MVE0MTcgNTUgNDIxIDUzVDQ0NyA0OFQ1MTEgNDZINTM4VjBINTI2UTUwMiAzIDM2MSAzVDE5NiAwSDE4NFY0NkgyMTFRMjMxIDQ2IDI0NSA0NlQyNzAgNDdUMjg2IDQ4VDI5NyA1MVQzMDMgNTRUMzA3IDU3VDMxMiA2MVYxNTBIMzEwUTMwOSAxNTEgMjg5IDE1M1QyMzIgMTY2VDE2MCAxOTVRMTQ5IDIwMSAxMzYgMjEwVDEwMyAyMzhUNjkgMjg0VDU2IDM0MlE1NiA0MTQgMTI4IDQ2N1QyOTQgNTMwUTMwOSA1MzIgMzEwIDUzM0gzMTJWNjIyWk0xNzAgMzQyUTE3MCAyMDcgMzA3IDE4OEgzMTJWNDk1SDMwOVEzMDEgNDk1IDI4MiA0OTFUMjMxIDQ2OVQxODYgNDIzUTE3MCAzODkgMTcwIDM0MlpNNDE1IDE4OFE0ODcgMTk5IDUxOSAyMzZUNTUxIDM0MlE1NTEgMzg0IDUzOSA0MTRUNTA3IDQ1OVQ0NzAgNDgxVDQzNCA0OTFUNDE1IDQ5NUg0MTBWMTg4SDQxNVoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzU1LC0xNTApIHNjYWxlKDAuNzA3KSIgZGF0YS1tangtdGV4Y2xhc3M9Ik9SRCI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiPjxwYXRoIGRhdGEtYz0iMUQ0M0YiIGQ9Ik0yMjggNjM3UTE5NCA2MzcgMTkyIDY0MVExOTEgNjQzIDE5MSA2NDlRMTkxIDY3MyAyMDIgNjgyUTIwNCA2ODMgMjE3IDY4M1EyNzEgNjgwIDM0NCA2ODBRNDg1IDY4MCA1MDYgNjgzSDUxOFE1MjQgNjc3IDUyNCA2NzRUNTIyIDY1NlE1MTcgNjQxIDUxMyA2MzdINDc1UTQwNiA2MzYgMzk0IDYyOFEzODcgNjI0IDM4MCA2MDBUMzEzIDMzNlEyOTcgMjcxIDI3OSAxOThUMjUyIDg4TDI0MyA1MlEyNDMgNDggMjUyIDQ4VDMxMSA0NkgzMjhRMzYwIDQ2IDM3OSA0N1Q0MjggNTRUNDc4IDcyVDUyMiAxMDZUNTY0IDE2MVE1ODAgMTkxIDU5NCAyMjhUNjExIDI3MFE2MTYgMjczIDYyOCAyNzNINjQxUTY0NyAyNjQgNjQ3IDI2MlQ2MjcgMjAzVDU4MyA4M1Q1NTcgOVE1NTUgNCA1NTMgM1Q1MzcgMFQ0OTQgLTFRNDgzIC0xIDQxOCAtMVQyOTQgMEgxMTZRMzIgMCAzMiAxMFEzMiAxNyAzNCAyNFEzOSA0MyA0NCA0NVE0OCA0NiA1OSA0Nkg2NVE5MiA0NiAxMjUgNDlRMTM5IDUyIDE0NCA2MVExNDcgNjUgMjE2IDMzOVQyODUgNjI4UTI4NSA2MzUgMjI4IDYzN1oiPjwvcGF0aD48L2c+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTI4OSwwKSI+PHBhdGggZGF0YS1jPSIyMkM1IiBkPSJNNzggMjUwUTc4IDI3NCA5NSAyOTJUMTM4IDMxMFExNjIgMzEwIDE4MCAyOTRUMTk5IDI1MVExOTkgMjI2IDE4MiAyMDhUMTM5IDE5MFQ5NiAyMDdUNzggMjUwWiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtc3ViIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5Nzg5LjMsMCkiPjxnIGRhdGEtbW1sLW5vZGU9Im1pIj48cGF0aCBkYXRhLWM9IjFENzBFIiBkPSJNMTg0IC0xMVExMTYgLTExIDc0IDM0VDMxIDE0N1EzMSAyNDcgMTA0IDMzM1QyNzQgNDMwUTI3NSA0MzEgNDE0IDQzMUg1NTJRNTUzIDQzMCA1NTUgNDI5VDU1OSA0MjdUNTYyIDQyNVQ1NjUgNDIyVDU2NyA0MjBUNTY5IDQxNlQ1NzAgNDEyVDU3MSA0MDdUNTcyIDQwMVE1NzIgMzU3IDUwNyAzNTdRNTAwIDM1NyA0OTAgMzU3VDQ3NiAzNThINDE2TDQyMSAzNDhRNDM5IDMxMCA0MzkgMjYzUTQzOSAxNTMgMzU5IDcxVDE4NCAtMTFaTTM2MSAyNzhRMzYxIDM1OCAyNzYgMzU4UTE1MiAzNTggMTE1IDE4NFExMTQgMTgwIDExNCAxNzhRMTA2IDE0MSAxMDYgMTE3UTEwNiA2NyAxMzEgNDdUMTg4IDI2UTI0MiAyNiAyODcgNzNRMzE2IDEwMyAzMzQgMTUzVDM1NiAyMzNUMzYxIDI3OFoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjA0LC0xNTApIHNjYWxlKDAuNzA3KSIgZGF0YS1tangtdGV4Y2xhc3M9Ik9SRCI+PGcgZGF0YS1tbWwtbm9kZT0ibXRleHQiPjxwYXRoIGRhdGEtYz0iNzMiIGQ9Ik0yOTUgMzE2UTI5NSAzNTYgMjY4IDM4NVQxOTAgNDE0UTE1NCA0MTQgMTI4IDQwMVE5OCAzODIgOTggMzQ5UTk3IDM0NCA5OCAzMzZUMTE0IDMxMlQxNTcgMjg3UTE3NSAyODIgMjAxIDI3OFQyNDUgMjY5VDI3NyAyNTZRMjk0IDI0OCAzMTAgMjM2VDM0MiAxOTVUMzU5IDEzM1EzNTkgNzEgMzIxIDMxVDE5OCAtMTBIMTkwUTEzOCAtMTAgOTQgMjZMODYgMTlMNzcgMTBRNzEgNCA2NSAtMUw1NCAtMTFINDZINDJRMzkgLTExIDMzIC01Vjc0VjEzMlEzMyAxNTMgMzUgMTU3VDQ1IDE2Mkg1NFE2NiAxNjIgNzAgMTU4VDc1IDE0NlQ4MiAxMTlUMTAxIDc3UTEzNiAyNiAxOTggMjZRMjk1IDI2IDI5NSAxMDRRMjk1IDEzMyAyNzcgMTUxUTI1NyAxNzUgMTk0IDE4N1QxMTEgMjEwUTc1IDIyNyA1NCAyNTZUMzMgMzE4UTMzIDM1NyA1MCAzODRUOTMgNDI0VDE0MyA0NDJUMTg3IDQ0N0gxOThRMjM4IDQ0NyAyNjggNDMyTDI4MyA0MjRMMjkyIDQzMVEzMDIgNDQwIDMxNCA0NDhIMzIySDMyNlEzMjkgNDQ4IDMzNSA0NDJWMzEwTDMyOSAzMDRIMzAxUTI5NSAzMTAgMjk1IDMxNloiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjZDIiBkPSJNNDIgNDZINTZROTUgNDYgMTAzIDYwVjY4UTEwMyA3NyAxMDMgOTFUMTAzIDEyNFQxMDQgMTY3VDEwNCAyMTdUMTA0IDI3MlQxMDQgMzI5UTEwNCAzNjYgMTA0IDQwN1QxMDQgNDgyVDEwNCA1NDJUMTAzIDU4NlQxMDMgNjAzUTEwMCA2MjIgODkgNjI4VDQ0IDYzN0gyNlY2NjBRMjYgNjgzIDI4IDY4M0wzOCA2ODRRNDggNjg1IDY3IDY4NlQxMDQgNjg4UTEyMSA2ODkgMTQxIDY5MFQxNzEgNjkzVDE4MiA2OTRIMTg1VjM3OVExODUgNjIgMTg2IDYwUTE5MCA1MiAxOTggNDlRMjE5IDQ2IDI0NyA0NkgyNjNWMEgyNTVMMjMyIDFRMjA5IDIgMTgzIDJUMTQ1IDNUMTA3IDNUNTcgMUwzNCAwSDI2VjQ2SDQyWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk0LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2OSIgZD0iTTY5IDYwOVE2OSA2MzcgODcgNjUzVDEzMSA2NjlRMTU0IDY2NyAxNzEgNjUyVDE4OCA2MDlRMTg4IDU3OSAxNzEgNTY0VDEyOSA1NDlRMTA0IDU0OSA4NyA1NjRUNjkgNjA5Wk0yNDcgMFEyMzIgMyAxNDMgM1ExMzIgMyAxMDYgM1Q1NiAxTDM0IDBIMjZWNDZINDJRNzAgNDYgOTEgNDlRMTAwIDUzIDEwMiA2MFQxMDQgMTAyVjIwNVYyOTNRMTA0IDM0NSAxMDIgMzU5VDg4IDM3OFE3NCAzODUgNDEgMzg1SDMwVjQwOFEzMCA0MzEgMzIgNDMxTDQyIDQzMlE1MiA0MzMgNzAgNDM0VDEwNiA0MzZRMTIzIDQzNyAxNDIgNDM4VDE3MSA0NDFUMTgyIDQ0MkgxODVWNjJRMTkwIDUyIDE5NyA1MFQyMzIgNDZIMjU1VjBIMjQ3WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjcyLDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2MyIgZD0iTTM3MCAzMDVUMzQ5IDMwNVQzMTMgMzIwVDI5NyAzNThRMjk3IDM4MSAzMTIgMzk2UTMxNyA0MDEgMzE3IDQwMlQzMDcgNDA0UTI4MSA0MDggMjU4IDQwOFEyMDkgNDA4IDE3OCAzNzZRMTMxIDMyOSAxMzEgMjE5UTEzMSAxMzcgMTYyIDkwUTIwMyAyOSAyNzIgMjlRMzEzIDI5IDMzOCA1NVQzNzQgMTE3UTM3NiAxMjUgMzc5IDEyN1QzOTUgMTI5SDQwOVE0MTUgMTIzIDQxNSAxMjBRNDE1IDExNiA0MTEgMTA0VDM5NSA3MVQzNjYgMzNUMzE4IDJUMjQ5IC0xMVExNjMgLTExIDk5IDUzVDM0IDIxNFEzNCAzMTggOTkgMzgzVDI1MCA0NDhUMzcwIDQyMVQ0MDQgMzU3UTQwNCAzMzQgMzg3IDMyMFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDk1MCwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNkIiIGQ9Ik0zNiA0Nkg1MFE4OSA0NiA5NyA2MFY2OFE5NyA3NyA5NyA5MVQ5NyAxMjRUOTggMTY3VDk4IDIxN1Q5OCAyNzJUOTggMzI5UTk4IDM2NiA5OCA0MDdUOTggNDgyVDk4IDU0MlQ5NyA1ODZUOTcgNjAzUTk0IDYyMiA4MyA2MjhUMzggNjM3SDIwVjY2MFEyMCA2ODMgMjIgNjgzTDMyIDY4NFE0MiA2ODUgNjEgNjg2VDk4IDY4OFExMTUgNjg5IDEzNSA2OTBUMTY1IDY5M1QxNzYgNjk0SDE3OVY0NjNMMTgwIDIzM0wyNDAgMjg3UTMwMCAzNDEgMzA0IDM0N1EzMTAgMzU2IDMxMCAzNjRRMzEwIDM4MyAyODkgMzg1SDI4NFY0MzFIMjkzUTMwOCA0MjggNDEyIDQyOFE0NzUgNDI4IDQ4NCA0MzFINDg5VjM4NUg0NzZRNDA3IDM4MCAzNjAgMzQxUTI4NiAyNzggMjg2IDI3NFEyODYgMjczIDM0OSAxODFUNDIwIDc5UTQzNCA2MCA0NTEgNTNUNTAwIDQ2SDUxMVYwSDUwNVE0OTYgMyA0MTggM1EzMjIgMyAzMDcgMEgyOTlWNDZIMzA2UTMzMCA0OCAzMzAgNjVRMzMwIDcyIDMyNiA3OVEzMjMgODQgMjc2IDE1M1QyMjggMjIyTDE3NiAxNzZWMTIwVjg0UTE3NiA2NSAxNzggNTlUMTg5IDQ5UTIxMCA0NiAyMzggNDZIMjU0VjBIMjQ2UTIzMSAzIDEzNyAzVDI4IDBIMjBWNDZIMzZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMzk0LDApIj48L3BhdGg+PC9nPjwvZz48L2c+PC9nPjwvZz48L3N2Zz4=\" alt=\"F_int = (W_t / δ_thin)^3 · Φ_L · σ_slick\"></div>" +
      "<p>where the overall flicker intensity (<i>F</i><sub>int</sub>) directly scales with the volumetric density of the wicker fibers. Here, <i>W</i><sub>t</sub> represents Wicker Thickness (measured in precise sub-millimeter reed-diameters); <i>F</i><sub>a</sub> represents Flicker Activity / Spurious Flammability (measured in Hertzian flame-jitter-ticks per square inch); <i>Φ</i><sub>L</sub> represents Total Luminous Flux (in Lumens); and <i>σ</i><sub>slick</sub> represents the Slickness-Flicker Friction Coefficient of Braided Strands. In addition, the theorem of spurious lumen propagation:</p>" +
      "<div class=\"equation\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NTIiIGhlaWdodD0iNDciIHZpZXdCb3g9IjAgLTE1NjIuNSAyNzE5Mi42IDI4MDguNSIgcm9sZT0iaW1nIj48ZyBzdHJva2U9IiMxOTExMGIiIGZpbGw9IiMxOTExMGIiIHN0cm9rZS13aWR0aD0iMCIgdHJhbnNmb3JtPSJzY2FsZSgxLC0xKSI+PGcgZGF0YS1tbWwtbm9kZT0ibWF0aCI+PGcgZGF0YS1tbWwtbm9kZT0ibXVuZGVyb3ZlciI+PGcgZGF0YS1tbWwtbm9kZT0ibW8iPjxwYXRoIGRhdGEtYz0iMjIxMSIgZD0iTTYwIDk0OFE2MyA5NTAgNjY1IDk1MEgxMjY3TDEzMjUgODE1UTEzODQgNjc3IDEzODggNjY5SDEzNDhMMTM0MSA2ODNRMTMyMCA3MjQgMTI4NSA3NjFRMTIzNSA4MDkgMTE3NCA4MzhUMTAzMyA4ODFUODgyIDg5OFQ2OTkgOTAySDU3NEg1NDNIMjUxTDI1OSA4OTFRNzIyIDI1OCA3MjQgMjUyUTcyNSAyNTAgNzI0IDI0NlE3MjEgMjQzIDQ2MCAtNTZMMTk2IC0zNTZRMTk2IC0zNTcgNDA3IC0zNTdRNDU5IC0zNTcgNTQ4IC0zNTdUNjc2IC0zNThRODEyIC0zNTggODk2IC0zNTNUMTA2MyAtMzMyVDEyMDQgLTI4M1QxMzA3IC0xOTZRMTMyOCAtMTcwIDEzNDggLTEyNEgxMzg4UTEzODggLTEyNSAxMzgxIC0xNDVUMTM1NiAtMjEwVDEzMjUgLTI5NEwxMjY3IC00NDlMNjY2IC00NTBRNjQgLTQ1MCA2MSAtNDQ4UTU1IC00NDYgNTUgLTQzOVE1NSAtNDM3IDU3IC00MzNMNTkwIDE3N1E1OTAgMTc4IDU1NyAyMjJUNDUyIDM2NlQzMjIgNTQ0TDU2IDkwOUw1NSA5MjRRNTUgOTQ1IDYwIDk0OFoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQ4LjIsLTEwODcuOSkgc2NhbGUoMC43MDcpIiBkYXRhLW1qeC10ZXhjbGFzcz0iT1JEIj48ZyBkYXRhLW1tbC1ub2RlPSJtaSI+PHBhdGggZGF0YS1jPSIxRDQ1NiIgZD0iTTE4NCA2MDBRMTg0IDYyNCAyMDMgNjQyVDI0NyA2NjFRMjY1IDY2MSAyNzcgNjQ5VDI5MCA2MTlRMjkwIDU5NiAyNzAgNTc3VDIyNiA1NTdRMjExIDU1NyAxOTggNTY3VDE4NCA2MDBaTTIxIDI4N1EyMSAyOTUgMzAgMzE4VDU0IDM2OVQ5OCA0MjBUMTU4IDQ0MlExOTcgNDQyIDIyMyA0MTlUMjUwIDM1N1EyNTAgMzQwIDIzNiAzMDFUMTk2IDE5NlQxNTQgODNRMTQ5IDYxIDE0OSA1MVExNDkgMjYgMTY2IDI2UTE3NSAyNiAxODUgMjlUMjA4IDQzVDIzNSA3OFQyNjAgMTM3UTI2MyAxNDkgMjY1IDE1MVQyODIgMTUzUTMwMiAxNTMgMzAyIDE0M1EzMDIgMTM1IDI5MyAxMTJUMjY4IDYxVDIyMyAxMVQxNjEgLTExUTEyOSAtMTEgMTAyIDEwVDc0IDc0UTc0IDkxIDc5IDEwNlQxMjIgMjIwUTE2MCAzMjEgMTY2IDM0MVQxNzMgMzgwUTE3MyA0MDQgMTU2IDQwNEgxNTRRMTI0IDQwNCA5OSAzNzFUNjEgMjg3UTYwIDI4NiA1OSAyODRUNTggMjgxVDU2IDI3OVQ1MyAyNzhUNDkgMjc4VDQxIDI3OEgyN1EyMSAyODQgMjEgMjg3WiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzQ1LDApIj48cGF0aCBkYXRhLWM9IjNEIiBkPSJNNTYgMzQ3UTU2IDM2MCA3MCAzNjdINzA3UTcyMiAzNTkgNzIyIDM0N1E3MjIgMzM2IDcwOCAzMjhMMzkwIDMyN0g3MlE1NiAzMzIgNTYgMzQ3Wk01NiAxNTNRNTYgMTY4IDcyIDE3M0g3MDhRNzIyIDE2MyA3MjIgMTUzUTcyMiAxNDAgNzA3IDEzM0g3MFE1NiAxNDAgNTYgMTUzWiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTEyMywwKSI+PHBhdGggZGF0YS1jPSIzMSIgZD0iTTIxMyA1NzhMMjAwIDU3M1ExODYgNTY4IDE2MCA1NjNUMTAyIDU1Nkg4M1Y2MDJIMTAyUTE0OSA2MDQgMTg5IDYxN1QyNDUgNjQxVDI3MyA2NjNRMjc1IDY2NiAyODUgNjY2UTI5NCA2NjYgMzAyIDY2MFYzNjFMMzAzIDYxUTMxMCA1NCAzMTUgNTJUMzM5IDQ4VDQwMSA0Nkg0MjdWMEg0MTZRMzk1IDMgMjU3IDNRMTIxIDMgMTAwIDBIODhWNDZIMTE0UTEzNiA0NiAxNTIgNDZUMTc3IDQ3VDE5MyA1MFQyMDEgNTJUMjA3IDU3VDIxMyA2MVY1NzhaIj48L3BhdGg+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJUZVhBdG9tIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MDkuOSwxMTUwKSBzY2FsZSgwLjcwNykiIGRhdGEtbWp4LXRleGNsYXNzPSJPUkQiPjxnIGRhdGEtbW1sLW5vZGU9Im1pIj48cGF0aCBkYXRhLWM9IjFENDVCIiBkPSJNMjEgMjg3UTIyIDI5MyAyNCAzMDNUMzYgMzQxVDU2IDM4OFQ4OSA0MjVUMTM1IDQ0MlExNzEgNDQyIDE5NSA0MjRUMjI1IDM5MFQyMzEgMzY5UTIzMSAzNjcgMjMyIDM2N0wyNDMgMzc4UTMwNCA0NDIgMzgyIDQ0MlE0MzYgNDQyIDQ2OSA0MTVUNTAzIDMzNlQ0NjUgMTc5VDQyNyA1MlE0MjcgMjYgNDQ0IDI2UTQ1MCAyNiA0NTMgMjdRNDgyIDMyIDUwNSA2NVQ1NDAgMTQ1UTU0MiAxNTMgNTYwIDE1M1E1ODAgMTUzIDU4MCAxNDVRNTgwIDE0NCA1NzYgMTMwUTU2OCAxMDEgNTU0IDczVDUwOCAxN1Q0MzkgLTEwUTM5MiAtMTAgMzcxIDE3VDM1MCA3M1EzNTAgOTIgMzg2IDE5M1Q0MjMgMzQ1UTQyMyA0MDQgMzc5IDQwNEgzNzRRMjg4IDQwNCAyMjkgMzAzTDIyMiAyOTFMMTg5IDE1N1ExNTYgMjYgMTUxIDE2UTEzOCAtMTEgMTA4IC0xMVE5NSAtMTEgODcgLTVUNzYgN1Q3NCAxN1E3NCAzMCAxMTIgMTgwVDE1MiAzNDNRMTUzIDM0OCAxNTMgMzY2UTE1MyA0MDUgMTI5IDQwNVE5MSA0MDUgNjYgMzA1UTYwIDI4NSA2MCAyODRRNTggMjc4IDQxIDI3OEgyN1EyMSAyODQgMjEgMjg3WiI+PC9wYXRoPjwvZz48L2c+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1zdWIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MTAuNywwKSI+PGcgZGF0YS1tbWwtbm9kZT0ibXRleHQiPjxwYXRoIGRhdGEtYz0iNTMiIGQ9Ik01NSA1MDdRNTUgNTkwIDExMiA2NDdUMjQzIDcwNEgyNTdRMzQyIDcwNCA0MDUgNjQxTDQyNiA2NzJRNDMxIDY3OSA0MzYgNjg3VDQ0NiA3MDBMNDQ5IDcwNFE0NTAgNzA0IDQ1MyA3MDRUNDU5IDcwNUg0NjNRNDY2IDcwNSA0NzIgNjk5VjQ2Mkw0NjYgNDU2SDQ0OFE0MzcgNDU2IDQzNSA0NTlUNDMwIDQ3OVE0MTMgNjA1IDMyOSA2NDZRMjkyIDY2MiAyNTQgNjYyUTIwMSA2NjIgMTY4IDYyNlQxMzUgNTQyUTEzNSA1MDggMTUyIDQ4MFQyMDAgNDM1UTIxMCA0MzEgMjg2IDQxMlQzNzAgMzg5UTQyNyAzNjcgNDYzIDMxNFQ1MDAgMTkxUTUwMCAxMTAgNDQ4IDQ1VDMwMSAtMjFRMjQ1IC0yMSAyMDEgLTRUMTQwIDI3TDEyMiA0MVExMTggMzYgMTA3IDIxVDg3IC03VDc4IC0yMVE3NiAtMjIgNjggLTIySDY0UTYxIC0yMiA1NSAtMTZWMTAxUTU1IDIyMCA1NiAyMjJRNTggMjI3IDc2IDIyN0g4OVE5NSAyMjEgOTUgMjE0UTk1IDE4MiAxMDUgMTUxVDEzOSA5MFQyMDUgNDJUMzA1IDI0UTM1MiAyNCAzODYgNjJUNDIwIDE1NVE0MjAgMTk4IDM5OCAyMzNUMzQwIDI4MVEyODQgMjk1IDI2NiAzMDBRMjYxIDMwMSAyMzkgMzA2VDIwNiAzMTRUMTc0IDMyNVQxNDEgMzQzVDExMiAzNjdUODUgNDAyUTU1IDQ1MSA1NSA1MDdaIj48L3BhdGg+PHBhdGggZGF0YS1jPSI3MCIgZD0iTTM2IC0xNDhINTBRODkgLTE0OCA5NyAtMTM0Vi0xMjZROTcgLTExOSA5NyAtMTA3VDk3IC03N1Q5OCAtMzhUOTggNlQ5OCA1NVQ5OCAxMDZROTggMTQwIDk4IDE3N1Q5OCAyNDNUOTggMjk2VDk3IDMzNVQ5NyAzNTFROTQgMzcwIDgzIDM3NlQzOCAzODVIMjBWNDA4UTIwIDQzMSAyMiA0MzFMMzIgNDMyUTQyIDQzMyA2MSA0MzRUOTggNDM2UTExNSA0MzcgMTM1IDQzOFQxNjUgNDQxVDE3NiA0NDJIMTc5VjQxNkwxODAgMzkwTDE4OCAzOTdRMjQ3IDQ0MSAzMjYgNDQxUTQwNyA0NDEgNDY0IDM3N1Q1MjIgMjE2UTUyMiAxMTUgNDU3IDUyVDMxMCAtMTFRMjQyIC0xMSAxOTAgMzNMMTgyIDQwVi00NVYtMTAxUTE4MiAtMTI4IDE4NCAtMTM0VDE5NSAtMTQ1UTIxNiAtMTQ4IDI0NCAtMTQ4SDI2MFYtMTk0SDI1MkwyMjggLTE5M1EyMDUgLTE5MiAxNzggLTE5MlQxNDAgLTE5MVEzNyAtMTkxIDI4IC0xOTRIMjBWLTE0OEgzNlpNNDI0IDIxOFE0MjQgMjkyIDM5MCAzNDdUMzA1IDQwMlEyMzQgNDAyIDE4MiAzMzdWOThRMjIyIDI2IDI5NCAyNlEzNDUgMjYgMzg0IDgwVDQyNCAyMThaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1NTYsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9Ijc1IiBkPSJNMzgzIDU4UTMyNyAtMTAgMjU2IC0xMEgyNDlRMTI0IC0xMCAxMDUgODlRMTA0IDk2IDEwMyAyMjZRMTAyIDMzNSAxMDIgMzQ4VDk2IDM2OVE4NiAzODUgMzYgMzg1SDI1VjQwOFEyNSA0MzEgMjcgNDMxTDM4IDQzMlE0OCA0MzMgNjcgNDM0VDEwNSA0MzZRMTIyIDQzNyAxNDIgNDM4VDE3MiA0NDFUMTg0IDQ0MkgxODdWMjYxUTE4OCA3NyAxOTAgNjRRMTkzIDQ5IDIwNCA0MFEyMjQgMjYgMjY0IDI2UTI5MCAyNiAzMTEgMzVUMzQzIDU4VDM2MyA5MFQzNzUgMTIwVDM3OSAxNDRRMzc5IDE0NSAzNzkgMTYxVDM4MCAyMDFUMzgwIDI0OFYzMTVRMzgwIDM2MSAzNzAgMzcyVDMyMCAzODVIMzAyVjQzMVEzMDQgNDMxIDM3OCA0MzZUNDU3IDQ0Mkg0NjRWMjY0UTQ2NCA4NCA0NjUgODFRNDY4IDYxIDQ3OSA1NVQ1MjQgNDZINTQyVjBRNTQwIDAgNDY3IC01VDM5MCAtMTFIMzgzVjU4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTExMiwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNzIiIGQ9Ik0zNiA0Nkg1MFE4OSA0NiA5NyA2MFY2OFE5NyA3NyA5NyA5MVQ5OCAxMjJUOTggMTYxVDk4IDIwM1E5OCAyMzQgOTggMjY5VDk4IDMyOEw5NyAzNTFROTQgMzcwIDgzIDM3NlQzOCAzODVIMjBWNDA4UTIwIDQzMSAyMiA0MzFMMzIgNDMyUTQyIDQzMyA2MCA0MzRUOTYgNDM2UTExMiA0MzcgMTMxIDQzOFQxNjAgNDQxVDE3MSA0NDJIMTc0VjM3M1EyMTMgNDQxIDI3MSA0NDFIMjc3UTMyMiA0NDEgMzQzIDQxOVQzNjQgMzczUTM2NCAzNTIgMzUxIDMzN1QzMTMgMzIyUTI4OCAzMjIgMjc2IDMzOFQyNjMgMzcyUTI2MyAzODEgMjY1IDM4OFQyNzAgNDAwVDI3MyA0MDVRMjcxIDQwNyAyNTAgNDAxUTIzNCAzOTMgMjI2IDM4NlExNzkgMzQxIDE3OSAyMDdWMTU0UTE3OSAxNDEgMTc5IDEyN1QxNzkgMTAxVDE4MCA4MVQxODAgNjZWNjFRMTgxIDU5IDE4MyA1N1QxODggNTRUMTkzIDUxVDIwMCA0OVQyMDcgNDhUMjE2IDQ3VDIyNSA0N1QyMzUgNDZUMjQ1IDQ2SDI3NlYwSDI2N1EyNDkgMyAxNDAgM1EzNyAzIDI4IDBIMjBWNDZIMzZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjY4LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2OSIgZD0iTTY5IDYwOVE2OSA2MzcgODcgNjUzVDEzMSA2NjlRMTU0IDY2NyAxNzEgNjUyVDE4OCA2MDlRMTg4IDU3OSAxNzEgNTY0VDEyOSA1NDlRMTA0IDU0OSA4NyA1NjRUNjkgNjA5Wk0yNDcgMFEyMzIgMyAxNDMgM1ExMzIgMyAxMDYgM1Q1NiAxTDM0IDBIMjZWNDZINDJRNzAgNDYgOTEgNDlRMTAwIDUzIDEwMiA2MFQxMDQgMTAyVjIwNVYyOTNRMTA0IDM0NSAxMDIgMzU5VDg4IDM3OFE3NCAzODUgNDEgMzg1SDMwVjQwOFEzMCA0MzEgMzIgNDMxTDQyIDQzMlE1MiA0MzMgNzAgNDM0VDEwNiA0MzZRMTIzIDQzNyAxNDIgNDM4VDE3MSA0NDFUMTgyIDQ0MkgxODVWNjJRMTkwIDUyIDE5NyA1MFQyMzIgNDZIMjU1VjBIMjQ3WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjA2MCwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNkYiIGQ9Ik0yOCAyMTRRMjggMzA5IDkzIDM3OFQyNTAgNDQ4UTM0MCA0NDggNDA1IDM4MFQ0NzEgMjE1UTQ3MSAxMjAgNDA3IDU1VDI1MCAtMTBRMTUzIC0xMCA5MSA1N1QyOCAyMTRaTTI1MCAzMFEzNzIgMzAgMzcyIDE5M1YyMjVWMjUwUTM3MiAyNzIgMzcxIDI4OFQzNjQgMzI2VDM0OCAzNjJUMzE3IDM5MFQyNjggNDEwUTI2MyA0MTEgMjUyIDQxMVEyMjIgNDExIDE5NSAzOTlRMTUyIDM3NyAxMzkgMzM4VDEyNiAyNDZWMjI2UTEyNiAxMzAgMTQ1IDkxUTE3NyAzMCAyNTAgMzBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzM4LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI3NSIgZD0iTTM4MyA1OFEzMjcgLTEwIDI1NiAtMTBIMjQ5UTEyNCAtMTAgMTA1IDg5UTEwNCA5NiAxMDMgMjI2UTEwMiAzMzUgMTAyIDM0OFQ5NiAzNjlRODYgMzg1IDM2IDM4NUgyNVY0MDhRMjUgNDMxIDI3IDQzMUwzOCA0MzJRNDggNDMzIDY3IDQzNFQxMDUgNDM2UTEyMiA0MzcgMTQyIDQzOFQxNzIgNDQxVDE4NCA0NDJIMTg3VjI2MVExODggNzcgMTkwIDY0UTE5MyA0OSAyMDQgNDBRMjI0IDI2IDI2NCAyNlEyOTAgMjYgMzExIDM1VDM0MyA1OFQzNjMgOTBUMzc1IDEyMFQzNzkgMTQ0UTM3OSAxNDUgMzc5IDE2MVQzODAgMjAxVDM4MCAyNDhWMzE1UTM4MCAzNjEgMzcwIDM3MlQzMjAgMzg1SDMwMlY0MzFRMzA0IDQzMSAzNzggNDM2VDQ1NyA0NDJINDY0VjI2NFE0NjQgODQgNDY1IDgxUTQ2OCA2MSA0NzkgNTVUNTI0IDQ2SDU0MlYwUTU0MCAwIDQ2NyAtNVQzOTAgLTExSDM4M1Y1OFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI4MzgsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjczIiBkPSJNMjk1IDMxNlEyOTUgMzU2IDI2OCAzODVUMTkwIDQxNFExNTQgNDE0IDEyOCA0MDFROTggMzgyIDk4IDM0OVE5NyAzNDQgOTggMzM2VDExNCAzMTJUMTU3IDI4N1ExNzUgMjgyIDIwMSAyNzhUMjQ1IDI2OVQyNzcgMjU2UTI5NCAyNDggMzEwIDIzNlQzNDIgMTk1VDM1OSAxMzNRMzU5IDcxIDMyMSAzMVQxOTggLTEwSDE5MFExMzggLTEwIDk0IDI2TDg2IDE5TDc3IDEwUTcxIDQgNjUgLTFMNTQgLTExSDQ2SDQyUTM5IC0xMSAzMyAtNVY3NFYxMzJRMzMgMTUzIDM1IDE1N1Q0NSAxNjJINTRRNjYgMTYyIDcwIDE1OFQ3NSAxNDZUODIgMTE5VDEwMSA3N1ExMzYgMjYgMTk4IDI2UTI5NSAyNiAyOTUgMTA0UTI5NSAxMzMgMjc3IDE1MVEyNTcgMTc1IDE5NCAxODdUMTExIDIxMFE3NSAyMjcgNTQgMjU2VDMzIDMxOFEzMyAzNTcgNTAgMzg0VDkzIDQyNFQxNDMgNDQyVDE4NyA0NDdIMTk4UTIzOCA0NDcgMjY4IDQzMkwyODMgNDI0TDI5MiA0MzFRMzAyIDQ0MCAzMTQgNDQ4SDMyMkgzMjZRMzI5IDQ0OCAzMzUgNDQyVjMxMEwzMjkgMzA0SDMwMVEyOTUgMzEwIDI5NSAzMTZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMzk0LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSIyMCIgZD0iIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNzg4LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI0NiIgZD0iTTEyOCA2MTlRMTIxIDYyNiAxMTcgNjI4VDEwMSA2MzFUNTggNjM0SDI1VjY4MEg1ODJWNjc2UTU4NCA2NzAgNTk2IDU2MFQ2MTAgNDQ0VjQ0MEg1NzBWNDQ0UTU2MyA0OTMgNTYxIDUwMVE1NTUgNTM4IDU0MyA1NjNUNTE2IDYwMVQ0NzcgNjIyVDQzMSA2MzFUMzc0IDYzM0gzMzRIMjg2UTI1MiA2MzMgMjQ0IDYzMVQyMzMgNjIxUTIzMiA2MTkgMjMyIDQ5MFYzNjNIMjg0UTI4NyAzNjMgMzAzIDM2M1QzMjcgMzY0VDM0OSAzNjdUMzcyIDM3M1QzODkgMzg1UTQwNyA0MDMgNDEwIDQ1OVY0ODBINDUwVjIwMEg0MTBWMjIxUTQwNyAyNzYgMzg5IDI5NlEzODEgMzAzIDM3MSAzMDdUMzQ4IDMxM1QzMjcgMzE2VDMwMyAzMTdUMjg0IDMxN0gyMzJWMTg5TDIzMyA2MVEyNDAgNTQgMjQ1IDUyVDI3MCA0OFQzMzMgNDZIMzYwVjBIMzQ4UTMyNCAzIDE4MiAzUTUxIDMgMzYgMEgyNVY0Nkg1OFExMDAgNDcgMTA5IDQ5VDEyOCA2MVY2MTlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MDM4LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2QyIgZD0iTTQyIDQ2SDU2UTk1IDQ2IDEwMyA2MFY2OFExMDMgNzcgMTAzIDkxVDEwMyAxMjRUMTA0IDE2N1QxMDQgMjE3VDEwNCAyNzJUMTA0IDMyOVExMDQgMzY2IDEwNCA0MDdUMTA0IDQ4MlQxMDQgNTQyVDEwMyA1ODZUMTAzIDYwM1ExMDAgNjIyIDg5IDYyOFQ0NCA2MzdIMjZWNjYwUTI2IDY4MyAyOCA2ODNMMzggNjg0UTQ4IDY4NSA2NyA2ODZUMTA0IDY4OFExMjEgNjg5IDE0MSA2OTBUMTcxIDY5M1QxODIgNjk0SDE4NVYzNzlRMTg1IDYyIDE4NiA2MFExOTAgNTIgMTk4IDQ5UTIxOSA0NiAyNDcgNDZIMjYzVjBIMjU1TDIzMiAxUTIwOSAyIDE4MyAyVDE0NSAzVDEwNyAzVDU3IDFMMzQgMEgyNlY0Nkg0MloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ2OTEsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjYxIiBkPSJNMTM3IDMwNVQxMTUgMzA1VDc4IDMyMFQ2MyAzNTlRNjMgMzk0IDk3IDQyMVQyMTggNDQ4UTI5MSA0NDggMzM2IDQxNlQzOTYgMzQwUTQwMSAzMjYgNDAxIDMwOVQ0MDIgMTk0VjEyNFE0MDIgNzYgNDA3IDU4VDQyOCA0MFE0NDMgNDAgNDQ4IDU2VDQ1MyAxMDlWMTQ1SDQ5M1YxMDZRNDkyIDY2IDQ5MCA1OVE0ODEgMjkgNDU1IDEyVDQwMCAtNlQzNTMgMTJUMzI5IDU0VjU4TDMyNyA1NVEzMjUgNTIgMzIyIDQ5VDMxNCA0MFQzMDIgMjlUMjg3IDE3VDI2OSA2VDI0NyAtMlQyMjEgLThUMTkwIC0xMVExMzAgLTExIDgyIDIwVDM0IDEwN1EzNCAxMjggNDEgMTQ3VDY4IDE4OFQxMTYgMjI1VDE5NCAyNTNUMzA0IDI2OEgzMThWMjkwUTMxOCAzMjQgMzEyIDM0MFEyOTAgNDExIDIxNSA0MTFRMTk3IDQxMSAxODEgNDEwVDE1NiA0MDZUMTQ4IDQwM1ExNzAgMzg4IDE3MCAzNTlRMTcwIDMzNCAxNTQgMzIwWk0xMjYgMTA2UTEyNiA3NSAxNTAgNTFUMjA5IDI2UTI0NyAyNiAyNzYgNDlUMzE1IDEwOVEzMTcgMTE2IDMxOCAxNzVRMzE4IDIzMyAzMTcgMjMzUTMwOSAyMzMgMjk2IDIzMlQyNTEgMjIzVDE5MyAyMDNUMTQ3IDE2NlQxMjYgMTA2WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDk2OSwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNkQiIGQ9Ik00MSA0Nkg1NVE5NCA0NiAxMDIgNjBWNjhRMTAyIDc3IDEwMiA5MVQxMDIgMTIyVDEwMyAxNjFUMTAzIDIwM1ExMDMgMjM0IDEwMyAyNjlUMTAyIDMyOFYzNTFROTkgMzcwIDg4IDM3NlQ0MyAzODVIMjVWNDA4UTI1IDQzMSAyNyA0MzFMMzcgNDMyUTQ3IDQzMyA2NSA0MzRUMTAyIDQzNlExMTkgNDM3IDEzOCA0MzhUMTY3IDQ0MVQxNzggNDQySDE4MVY0MDJRMTgxIDM2NCAxODIgMzY0VDE4NyAzNjlUMTk5IDM4NFQyMTggNDAyVDI0NyA0MjFUMjg1IDQzN1EzMDUgNDQyIDMzNiA0NDJRMzUxIDQ0MiAzNjQgNDQwVDM4NyA0MzRUNDA2IDQyNlQ0MjEgNDE3VDQzMiA0MDZUNDQxIDM5NVQ0NDggMzg0VDQ1MiAzNzRUNDU1IDM2Nkw0NTcgMzYxTDQ2MCAzNjVRNDYzIDM2OSA0NjYgMzczVDQ3NSAzODRUNDg4IDM5N1Q1MDMgNDEwVDUyMyA0MjJUNTQ2IDQzMlQ1NzIgNDM5VDYwMyA0NDJRNzI5IDQ0MiA3NDAgMzI5UTc0MSAzMjIgNzQxIDE5MFYxMDRRNzQxIDY2IDc0MyA1OVQ3NTQgNDlRNzc1IDQ2IDgwMyA0Nkg4MTlWMEg4MTFMNzg4IDFRNzY0IDIgNzM3IDJUNjk5IDNRNTk2IDMgNTg3IDBINTc5VjQ2SDU5NVE2NTYgNDYgNjU2IDYyUTY1NyA2NCA2NTcgMjAwUTY1NiAzMzUgNjU1IDM0M1E2NDkgMzcxIDYzNSAzODVUNjExIDQwMlQ1ODUgNDA0UTU0MCA0MDQgNTA2IDM3MFE0NzkgMzQzIDQ3MiAzMTVUNDY0IDIzMlYxNjhWMTA4UTQ2NCA3OCA0NjUgNjhUNDY4IDU1VDQ3NyA0OVE0OTggNDYgNTI2IDQ2SDU0MlYwSDUzNEw1MTAgMVE0ODcgMiA0NjAgMlQ0MjIgM1EzMTkgMyAzMTAgMEgzMDJWNDZIMzE4UTM3OSA0NiAzNzkgNjJRMzgwIDY0IDM4MCAyMDBRMzc5IDMzNSAzNzggMzQzUTM3MiAzNzEgMzU4IDM4NVQzMzQgNDAyVDMwOCA0MDRRMjYzIDQwNCAyMjkgMzcwUTIwMiAzNDMgMTk1IDMxNVQxODcgMjMyVjE2OFYxMDhRMTg3IDc4IDE4OCA2OFQxOTEgNTVUMjAwIDQ5UTIyMSA0NiAyNDkgNDZIMjY1VjBIMjU3TDIzNCAxUTIxMCAyIDE4MyAyVDE0NSAzUTQyIDMgMzMgMEgyNVY0Nkg0MVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0NjksMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjY1IiBkPSJNMjggMjE4UTI4IDI3MyA0OCAzMThUOTggMzkxVDE2MyA0MzNUMjI5IDQ0OFEyODIgNDQ4IDMyMCA0MzBUMzc4IDM4MFQ0MDYgMzE2VDQxNSAyNDVRNDE1IDIzOCA0MDggMjMxSDEyNlYyMTZRMTI2IDY4IDIyNiAzNlEyNDYgMzAgMjcwIDMwUTMxMiAzMCAzNDIgNjJRMzU5IDc5IDM2OSAxMDRMMzc5IDEyOFEzODIgMTMxIDM5NSAxMzFIMzk4UTQxNSAxMzEgNDE1IDEyMVE0MTUgMTE3IDQxMiAxMDhRMzkzIDUzIDM0OSAyMVQyNTAgLTExUTE1NSAtMTEgOTIgNThUMjggMjE4Wk0zMzMgMjc1UTMyMiA0MDMgMjM4IDQxMUgyMzZRMjI4IDQxMSAyMjAgNDEwVDE5NSA0MDJUMTY2IDM4MVQxNDMgMzQwVDEyNyAyNzRWMjY3SDMzM1YyNzVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MzAyLDApIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9IlRlWEF0b20iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY3NzksLTIyOS40KSBzY2FsZSgwLjcwNykiIGRhdGEtbWp4LXRleGNsYXNzPSJPUkQiPjxnIGRhdGEtbW1sLW5vZGU9Im1pIj48cGF0aCBkYXRhLWM9IjFENDU2IiBkPSJNMTg0IDYwMFExODQgNjI0IDIwMyA2NDJUMjQ3IDY2MVEyNjUgNjYxIDI3NyA2NDlUMjkwIDYxOVEyOTAgNTk2IDI3MCA1NzdUMjI2IDU1N1EyMTEgNTU3IDE5OCA1NjdUMTg0IDYwMFpNMjEgMjg3UTIxIDI5NSAzMCAzMThUNTQgMzY5VDk4IDQyMFQxNTggNDQyUTE5NyA0NDIgMjIzIDQxOVQyNTAgMzU3UTI1MCAzNDAgMjM2IDMwMVQxOTYgMTk2VDE1NCA4M1ExNDkgNjEgMTQ5IDUxUTE0OSAyNiAxNjYgMjZRMTc1IDI2IDE4NSAyOVQyMDggNDNUMjM1IDc4VDI2MCAxMzdRMjYzIDE0OSAyNjUgMTUxVDI4MiAxNTNRMzAyIDE1MyAzMDIgMTQzUTMwMiAxMzUgMjkzIDExMlQyNjggNjFUMjIzIDExVDE2MSAtMTFRMTI5IC0xMSAxMDIgMTBUNzQgNzRRNzQgOTEgNzkgMTA2VDEyMiAyMjBRMTYwIDMyMSAxNjYgMzQxVDE3MyAzODBRMTczIDQwNCAxNTYgNDA0SDE1NFExMjQgNDA0IDk5IDM3MVQ2MSAyODdRNjAgMjg2IDU5IDI4NFQ1OCAyODFUNTYgMjc5VDUzIDI3OFQ0OSAyNzhUNDEgMjc4SDI3UTIxIDI4NCAyMSAyODdaIj48L3BhdGg+PC9nPjwvZz48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibW8iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDg5NjEuNCwwKSI+PHBhdGggZGF0YS1jPSIzRCIgZD0iTTU2IDM0N1E1NiAzNjAgNzAgMzY3SDcwN1E3MjIgMzU5IDcyMiAzNDdRNzIyIDMzNiA3MDggMzI4TDM5MCAzMjdINzJRNTYgMzMyIDU2IDM0N1pNNTYgMTUzUTU2IDE2OCA3MiAxNzNINzA4UTcyMiAxNjMgNzIyIDE1M1E3MjIgMTQwIDcwNyAxMzNINzBRNTYgMTQwIDU2IDE1M1oiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibXN1YiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAwMTcuMiwwKSI+PGcgZGF0YS1tbWwtbm9kZT0ibW8iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMSkiPjxwYXRoIGRhdGEtYz0iMjIyRSIgZD0iTTExNCAtNzk4UTEzMiAtODI0IDE2NSAtODI0SDE2N1ExOTUgLTgyNCAyMjMgLTc2NFQyNzUgLTYwMFQzMjAgLTM5MVQzNjIgLTE2NFEzNjUgLTE0MyAzNjcgLTEzM1EzODIgLTUyIDM5MCAyUTMxNCA0MCAyNzYgOTlRMjMwIDE2NyAyMzAgMjQ5UTIzMCAzNjMgMzA1IDQzNlQ0ODQgNTE5SDQ5NEw1MDMgNTYzUTU4NyA5MzkgNjMyIDEwODdUNzI3IDEyOThRNzc0IDEzNjAgODI4IDEzNjBRODg0IDEzNjAgOTEyIDEzMjVUOTQ0IDEyNDVROTQ0IDEyMjAgOTMyIDEyMDVUOTA5IDExODZUODg3IDExODNRODY2IDExODMgODQ5IDExOThUODMyIDEyMzlRODMyIDEyODcgODg1IDEyOTZMODgyIDEzMDBRODc5IDEzMDMgODc0IDEzMDdUODY2IDEzMTNRODUxIDEzMjMgODMzIDEzMjNRNzY2IDEzMjMgNjg4IDkyOVE2NjIgODExIDYxMCA0OTZRNzcwIDQxNiA3NzAgMjQ5UTc3MCAxNDcgNzAxIDY4VDUxNiAtMjFINTA2TDQ5NyAtNjVRNDA3IC00NjQgMzU3IC02MjNUMjM3IC04MzdRMjAzIC04NjIgMTY1IC04NjJRMTI1IC04NjIgOTIgLTgzMVQ1NSAtNzQ2UTU1IC03MTEgNzQgLTY5OFQxMTIgLTY4NVExMzMgLTY4NSAxNTAgLTcwMFQxNjcgLTc0MVExNjcgLTc4OSAxMTQgLTc5OFpNNDgwIDQ3OFE0NjAgNDc4IDQzNSA0NzBUMzgwIDQ0NFQzMjcgNDAxVDI4NyAzMzVUMjcxIDI0OVEyNzEgMTI0IDM3NSA1NkwzOTcgNDNMNDMxIDIyM0w0ODUgNDc4SDQ4MFpNNTE5IDIwUTU0NSAyMCA1NzggMzNUNjQ3IDcyVDcwNiAxNDRUNzMwIDI0OVE3MzAgMzgzIDYwMyA0NTVRNjAzIDQ1NCA1OTcgNDIxVDU4MiAzNDNUNTY5IDI3NlE1MTYgMjIgNTE1IDIwSDUxOVoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTg5LC04OTYuNCkgc2NhbGUoMC43MDcpIiBkYXRhLW1qeC10ZXhjbGFzcz0iT1JEIj48ZyBkYXRhLW1tbC1ub2RlPSJtdGV4dCI+PHBhdGggZGF0YS1jPSI1NyIgZD0iTTc5MiA2ODNRODEwIDY4MCA5MTQgNjgwUTk5MSA2ODAgMTAwMyA2ODNIMTAwOVY2MzdIOTk2UTkzMSA2MzMgOTE1IDU5OFE5MTIgNTkxIDg2MyA0MzhUNzY2IDEzNVQ3MTYgLTE3UTcxMSAtMjIgNjk0IC0yMlE2NzYgLTIyIDY3MyAtMTVRNjcxIC0xMyA1OTMgMjMxTDUxNCA0NzdMNDM1IDIzNFE0MTYgMTc0IDM5MSA5MlQzNTggLTZUMzQxIC0yMkgzMzFRMzE0IC0yMSAzMTAgLTE1UTMwOSAtMTQgMjA4IDMwMlQxMDQgNjIyUTk4IDYzMiA4NyA2MzNRNzMgNjM3IDM1IDYzN0gxOFY2ODNIMjdRNjkgNjgxIDE1NCA2ODFRMTY0IDY4MSAxODEgNjgxVDIxNiA2ODFUMjQ5IDY4MlQyNzYgNjgzSDI4N0gyOThWNjM3SDI4NVEyMTMgNjM3IDIxMyA2MjBRMjEzIDYxNiAyODkgMzgxTDM2NCAxNDRMNDI3IDMzOVE0OTAgNTM1IDQ5MiA1NDZRNDg3IDU2MCA0ODIgNTc4VDQ3NSA2MDJUNDY4IDYxOFQ0NjEgNjI4VDQ0OSA2MzNUNDMzIDYzNlQ0MDggNjM3SDM4MFY2ODNIMzg4UTM5NyA2ODAgNTA4IDY4MFE2MjkgNjgwIDY1MCA2ODNINjYwVjYzN0g2NDdRNTc2IDYzNyA1NzYgNjE5TDcyNyAxNDZRODY5IDU4MCA4NjkgNjAwUTg2OSA2MDUgODYzIDYxMlQ4MzkgNjI3VDc5NCA2MzdINzgzVjY4M0g3OTJaIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2OSIgZD0iTTY5IDYwOVE2OSA2MzcgODcgNjUzVDEzMSA2NjlRMTU0IDY2NyAxNzEgNjUyVDE4OCA2MDlRMTg4IDU3OSAxNzEgNTY0VDEyOSA1NDlRMTA0IDU0OSA4NyA1NjRUNjkgNjA5Wk0yNDcgMFEyMzIgMyAxNDMgM1ExMzIgMyAxMDYgM1Q1NiAxTDM0IDBIMjZWNDZINDJRNzAgNDYgOTEgNDlRMTAwIDUzIDEwMiA2MFQxMDQgMTAyVjIwNVYyOTNRMTA0IDM0NSAxMDIgMzU5VDg4IDM3OFE3NCAzODUgNDEgMzg1SDMwVjQwOFEzMCA0MzEgMzIgNDMxTDQyIDQzMlE1MiA0MzMgNzAgNDM0VDEwNiA0MzZRMTIzIDQzNyAxNDIgNDM4VDE3MSA0NDFUMTgyIDQ0MkgxODVWNjJRMTkwIDUyIDE5NyA1MFQyMzIgNDZIMjU1VjBIMjQ3WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAyOCwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNjMiIGQ9Ik0zNzAgMzA1VDM0OSAzMDVUMzEzIDMyMFQyOTcgMzU4UTI5NyAzODEgMzEyIDM5NlEzMTcgNDAxIDMxNyA0MDJUMzA3IDQwNFEyODEgNDA4IDI1OCA0MDhRMjA5IDQwOCAxNzggMzc2UTEzMSAzMjkgMTMxIDIxOVExMzEgMTM3IDE2MiA5MFEyMDMgMjkgMjcyIDI5UTMxMyAyOSAzMzggNTVUMzc0IDExN1EzNzYgMTI1IDM3OSAxMjdUMzk1IDEyOUg0MDlRNDE1IDEyMyA0MTUgMTIwUTQxNSAxMTYgNDExIDEwNFQzOTUgNzFUMzY2IDMzVDMxOCAyVDI0OSAtMTFRMTYzIC0xMSA5OSA1M1QzNCAyMTRRMzQgMzE4IDk5IDM4M1QyNTAgNDQ4VDM3MCA0MjFUNDA0IDM1N1E0MDQgMzM0IDM4NyAzMjBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMzA2LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2QiIgZD0iTTM2IDQ2SDUwUTg5IDQ2IDk3IDYwVjY4UTk3IDc3IDk3IDkxVDk3IDEyNFQ5OCAxNjdUOTggMjE3VDk4IDI3MlQ5OCAzMjlROTggMzY2IDk4IDQwN1Q5OCA0ODJUOTggNTQyVDk3IDU4NlQ5NyA2MDNROTQgNjIyIDgzIDYyOFQzOCA2MzdIMjBWNjYwUTIwIDY4MyAyMiA2ODNMMzIgNjg0UTQyIDY4NSA2MSA2ODZUOTggNjg4UTExNSA2ODkgMTM1IDY5MFQxNjUgNjkzVDE3NiA2OTRIMTc5VjQ2M0wxODAgMjMzTDI0MCAyODdRMzAwIDM0MSAzMDQgMzQ3UTMxMCAzNTYgMzEwIDM2NFEzMTAgMzgzIDI4OSAzODVIMjg0VjQzMUgyOTNRMzA4IDQyOCA0MTIgNDI4UTQ3NSA0MjggNDg0IDQzMUg0ODlWMzg1SDQ3NlE0MDcgMzgwIDM2MCAzNDFRMjg2IDI3OCAyODYgMjc0UTI4NiAyNzMgMzQ5IDE4MVQ0MjAgNzlRNDM0IDYwIDQ1MSA1M1Q1MDAgNDZINTExVjBINTA1UTQ5NiAzIDQxOCAzUTMyMiAzIDMwNyAwSDI5OVY0NkgzMDZRMzMwIDQ4IDMzMCA2NVEzMzAgNzIgMzI2IDc5UTMyMyA4NCAyNzYgMTUzVDIyOCAyMjJMMTc2IDE3NlYxMjBWODRRMTc2IDY1IDE3OCA1OVQxODkgNDlRMjEwIDQ2IDIzOCA0NkgyNTRWMEgyNDZRMjMxIDMgMTM3IDNUMjggMEgyMFY0NkgzNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3NTAsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjY1IiBkPSJNMjggMjE4UTI4IDI3MyA0OCAzMThUOTggMzkxVDE2MyA0MzNUMjI5IDQ0OFEyODIgNDQ4IDMyMCA0MzBUMzc4IDM4MFQ0MDYgMzE2VDQxNSAyNDVRNDE1IDIzOCA0MDggMjMxSDEyNlYyMTZRMTI2IDY4IDIyNiAzNlEyNDYgMzAgMjcwIDMwUTMxMiAzMCAzNDIgNjJRMzU5IDc5IDM2OSAxMDRMMzc5IDEyOFEzODIgMTMxIDM5NSAxMzFIMzk4UTQxNSAxMzEgNDE1IDEyMVE0MTUgMTE3IDQxMiAxMDhRMzkzIDUzIDM0OSAyMVQyNTAgLTExUTE1NSAtMTEgOTIgNThUMjggMjE4Wk0zMzMgMjc1UTMyMiA0MDMgMjM4IDQxMUgyMzZRMjI4IDQxMSAyMjAgNDEwVDE5NSA0MDJUMTY2IDM4MVQxNDMgMzQwVDEyNyAyNzRWMjY3SDMzM1YyNzVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMjc4LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI3MiIgZD0iTTM2IDQ2SDUwUTg5IDQ2IDk3IDYwVjY4UTk3IDc3IDk3IDkxVDk4IDEyMlQ5OCAxNjFUOTggMjAzUTk4IDIzNCA5OCAyNjlUOTggMzI4TDk3IDM1MVE5NCAzNzAgODMgMzc2VDM4IDM4NUgyMFY0MDhRMjAgNDMxIDIyIDQzMUwzMiA0MzJRNDIgNDMzIDYwIDQzNFQ5NiA0MzZRMTEyIDQzNyAxMzEgNDM4VDE2MCA0NDFUMTcxIDQ0MkgxNzRWMzczUTIxMyA0NDEgMjcxIDQ0MUgyNzdRMzIyIDQ0MSAzNDMgNDE5VDM2NCAzNzNRMzY0IDM1MiAzNTEgMzM3VDMxMyAzMjJRMjg4IDMyMiAyNzYgMzM4VDI2MyAzNzJRMjYzIDM4MSAyNjUgMzg4VDI3MCA0MDBUMjczIDQwNVEyNzEgNDA3IDI1MCA0MDFRMjM0IDM5MyAyMjYgMzg2UTE3OSAzNDEgMTc5IDIwN1YxNTRRMTc5IDE0MSAxNzkgMTI3VDE3OSAxMDFUMTgwIDgxVDE4MCA2NlY2MVExODEgNTkgMTgzIDU3VDE4OCA1NFQxOTMgNTFUMjAwIDQ5VDIwNyA0OFQyMTYgNDdUMjI1IDQ3VDIzNSA0NlQyNDUgNDZIMjc2VjBIMjY3UTI0OSAzIDE0MCAzUTM3IDMgMjggMEgyMFY0NkgzNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MjIsMCkiPjwvcGF0aD48L2c+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtcm93IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMzAyNC44LDApIj48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtMC41KSI+PHBhdGggZGF0YS1jPSIyOCIgZD0iTTcwMSAtOTQwUTcwMSAtOTQzIDY5NSAtOTQ5SDY2NFE2NjIgLTk0NyA2MzYgLTkyMlQ1OTEgLTg3OVQ1MzcgLTgxOFQ0NzUgLTczN1Q0MTIgLTYzNlQzNTAgLTUxMVQyOTUgLTM2MlQyNTAgLTE4NlQyMjEgMTdUMjA5IDI1MVEyMDkgOTYyIDU3MyAxMzYxUTU5NiAxMzg2IDYxNiAxNDA1VDY0OSAxNDM3VDY2NCAxNDUwSDY5NVE3MDEgMTQ0NCA3MDEgMTQ0MVE3MDEgMTQzNiA2ODEgMTQxNVQ2MjkgMTM1NlQ1NTcgMTI2MVQ0NzYgMTExOFQ0MDAgOTI3VDM0MCA2NzVUMzA4IDM1OVEzMDYgMzIxIDMwNiAyNTBRMzA2IC0xMzkgNDAwIC00MzBUNjkwIC05MjRRNzAxIC05MzYgNzAxIC05NDBaIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1pIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3MzYsMCkiPjxwYXRoIGRhdGEtYz0iMjIwNyIgZD0iTTQ2IDY3NlE0NiA2NzkgNTEgNjgzSDc4MVE3ODYgNjc5IDc4NiA2NzZRNzg2IDY3NCA2MTcgMzI2VDQ0NCAtMjZRNDM5IC0zMyA0MTYgLTMzVDM4OCAtMjZRMzg1IC0yMiAyMTYgMzI2VDQ2IDY3NlpNNjk3IDU5NlE2OTcgNTk3IDQ0NSA1OTdUMTkzIDU5NlExOTUgNTkxIDMxOSAzMzZUNDQ1IDgwTDY5NyA1OTZaIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzkxLjIsMCkiPjxwYXRoIGRhdGEtYz0iMjJDNSIgZD0iTTc4IDI1MFE3OCAyNzQgOTUgMjkyVDEzOCAzMTBRMTYyIDMxMCAxODAgMjk0VDE5OSAyNTFRMTk5IDIyNiAxODIgMjA4VDEzOSAxOTBUOTYgMjA3VDc4IDI1MFoiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibXN1YiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjI5MS40LDApIj48ZyBkYXRhLW1tbC1ub2RlPSJtb3ZlciI+PGcgZGF0YS1tbWwtbm9kZT0ibWkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUyLDApIj48cGF0aCBkYXRhLWM9IjFENDRBIiBkPSJNNDM2IDY4M1E0NTAgNjgzIDQ4NiA2ODJUNTUzIDY4MFE2MDQgNjgwIDYzOCA2ODFUNjc3IDY4MlE2OTUgNjgyIDY5NSA2NzRRNjk1IDY3MCA2OTIgNjU5UTY4NyA2NDEgNjgzIDYzOVQ2NjEgNjM3UTYzNiA2MzYgNjIxIDYzMlQ2MDAgNjI0VDU5NyA2MTVRNTk3IDYwMyA2MTMgMzc3VDYyOSAxMzhMNjMxIDE0MVE2MzMgMTQ0IDYzNyAxNTFUNjQ5IDE3MFQ2NjYgMjAwVDY5MCAyNDFUNzIwIDI5NVQ3NTkgMzYyUTg2MyA1NDYgODc3IDU3MlQ4OTIgNjA0UTg5MiA2MTkgODczIDYyOFQ4MzEgNjM3UTgxNyA2MzcgODE3IDY0N1E4MTcgNjUwIDgxOSA2NjBRODIzIDY3NiA4MjUgNjc5VDgzOSA2ODJRODQyIDY4MiA4NTYgNjgyVDg5NSA2ODJUOTQ5IDY4MVExMDE1IDY4MSAxMDM0IDY4M1ExMDQ4IDY4MyAxMDQ4IDY3MlExMDQ4IDY2NiAxMDQ1IDY1NVQxMDM4IDY0MFQxMDI4IDYzN1ExMDA2IDYzNyA5ODggNjMxVDk1OCA2MTdUOTM5IDYwMFQ5MjcgNTg0TDkyMyA1NzhMNzU0IDI4MlE1ODYgLTE0IDU4NSAtMTVRNTc5IC0yMiA1NjEgLTIyUTU0NiAtMjIgNTQyIC0xN1E1MzkgLTE0IDUyMyAyMjlUNTA2IDQ4MEw0OTQgNDYyUTQ3MiA0MjUgMzY2IDIzOVEyMjIgLTEzIDIyMCAtMTVUMjE1IC0xOVEyMTAgLTIyIDE5NyAtMjJRMTc4IC0yMiAxNzYgLTE1UTE3NiAtMTIgMTU0IDMwNFQxMzEgNjIyUTEyOSA2MzEgMTIxIDYzM1Q4MiA2MzdINThRNTEgNjQ0IDUxIDY0OFE1MiA2NzEgNjQgNjgzSDc2UTExOCA2ODAgMTc2IDY4MFEzMDEgNjgwIDMxMyA2ODNIMzIzUTMyOSA2NzcgMzI5IDY3NFQzMjcgNjU2UTMyMiA2NDEgMzE4IDYzN0gyOTdRMjM2IDYzNCAyMzIgNjIwUTI2MiAxNjAgMjY2IDEzNkw1MDEgNTUwTDQ5OSA1ODdRNDk2IDYyOSA0ODkgNjMyUTQ4MyA2MzYgNDQ3IDYzN1E0MjggNjM3IDQyMiA2MzlUNDE2IDY0OFE0MTYgNjUwIDQxOCA2NjBRNDE5IDY2NCA0MjAgNjY5VDQyMSA2NzZUNDI0IDY4MFQ0MjggNjgyVDQzNiA2ODNaIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3OCw4NzApIj48cGF0aCBkYXRhLWM9IjIxOTIiIGQ9Ik01NiAyMzdUNTYgMjUwVDcwIDI3MEg4MzVRNzE5IDM1NyA2OTIgNDkzUTY5MiA0OTQgNjkyIDQ5NlQ2OTEgNDk5UTY5MSA1MTEgNzA4IDUxMUg3MTFRNzIwIDUxMSA3MjMgNTEwVDcyOSA1MDZUNzMyIDQ5N1Q3MzUgNDgxVDc0MyA0NTZRNzY1IDM4OSA4MTYgMzM2VDkzNSAyNjFROTQ0IDI1OCA5NDQgMjUwUTk0NCAyNDQgOTM5IDI0MVQ5MTUgMjMxVDg3NyAyMTJRODM2IDE4NiA4MDYgMTUyVDc2MSA4NVQ3NDAgMzVUNzMyIDRRNzMwIC02IDcyNyAtOFQ3MTEgLTExUTY5MSAtMTEgNjkxIDBRNjkxIDcgNjk2IDI1UTcyOCAxNTEgODM1IDIzMEg3MFE1NiAyMzcgNTYgMjUwWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDgsMCkiPjwvcGF0aD48c3ZnIHdpZHRoPSIxNDgiIGhlaWdodD0iODY1IiB4PSIwIiB5PSItMTgyIiB2aWV3Qm94PSIzNyAtMTgyIDE0OCA4NjUiPjxwYXRoIGRhdGEtYz0iMjIxMiIgZD0iTTg0IDIzN1Q4NCAyNTBUOTggMjcwSDY3OVE2OTQgMjYyIDY5NCAyNTBUNjc5IDIzMEg5OFE4NCAyMzcgODQgMjUwWiIgdHJhbnNmb3JtPSJzY2FsZSgwLjI4NSwxKSI+PC9wYXRoPjwvc3ZnPjwvZz48L2c+PGcgZGF0YS1tbWwtbm9kZT0iVGVYQXRvbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTA1NSwtMTUwKSBzY2FsZSgwLjcwNykiIGRhdGEtbWp4LXRleGNsYXNzPSJPUkQiPjxnIGRhdGEtbW1sLW5vZGU9Im1pIj48cGF0aCBkYXRhLWM9IjFENDYxIiBkPSJNMjYgMzg1UTE5IDM5MiAxOSAzOTVRMTkgMzk5IDIyIDQxMVQyNyA0MjVRMjkgNDMwIDM2IDQzMFQ4NyA0MzFIMTQwTDE1OSA1MTFRMTYyIDUyMiAxNjYgNTQwVDE3MyA1NjZUMTc5IDU4NlQxODcgNjAzVDE5NyA2MTVUMjExIDYyNFQyMjkgNjI2UTI0NyA2MjUgMjU0IDYxNVQyNjEgNTk2UTI2MSA1ODkgMjUyIDU0OVQyMzIgNDcwTDIyMiA0MzNRMjIyIDQzMSAyNzIgNDMxSDMyM1EzMzAgNDI0IDMzMCA0MjBRMzMwIDM5OCAzMTcgMzg1SDIxMEwxNzQgMjQwUTEzNSA4MCAxMzUgNjhRMTM1IDI2IDE2MiAyNlExOTcgMjYgMjMwIDYwVDI4MyAxNDRRMjg1IDE1MCAyODggMTUxVDMwMyAxNTNIMzA3UTMyMiAxNTMgMzIyIDE0NVEzMjIgMTQyIDMxOSAxMzNRMzE0IDExNyAzMDEgOTVUMjY3IDQ4VDIxNiA2VDE1NSAtMTFRMTI1IC0xMSA5OCA0VDU5IDU2UTU3IDY0IDU3IDgzVjEwMUw5MiAyNDFRMTI3IDM4MiAxMjggMzgzUTEyOCAzODUgNzcgMzg1SDI2WiI+PC9wYXRoPjwvZz48L2c+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNjUxLjcsMCkgdHJhbnNsYXRlKDAgLTAuNSkiPjxwYXRoIGRhdGEtYz0iMjkiIGQ9Ik0zNCAxNDM4UTM0IDE0NDYgMzcgMTQ0OFQ1MCAxNDUwSDU2SDcxUTczIDE0NDggOTkgMTQyM1QxNDQgMTM4MFQxOTggMTMxOVQyNjAgMTIzOFQzMjMgMTEzN1QzODUgMTAxM1Q0NDAgODY0VDQ4NSA2ODhUNTE0IDQ4NVQ1MjYgMjUxUTUyNiAxMzQgNTE5IDUzUTQ3MiAtNTE5IDE2MiAtODYwUTEzOSAtODg1IDExOSAtOTA0VDg2IC05MzZUNzEgLTk0OUg1NlE0MyAtOTQ5IDM5IC05NDdUMzQgLTkzN1E4OCAtODgzIDE0MCAtODEzUTQyOCAtNDMwIDQyOCAyNTFRNDI4IDQ1MyA0MDIgNjI4VDMzOCA5MjJUMjQ1IDExNDZUMTQ1IDEzMDlUNDYgMTQyNVE0NCAxNDI3IDQyIDE0MjlUMzkgMTQzM1QzNiAxNDM2TDM0IDE0MzhaIj48L3BhdGg+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTc2MzQuNywwKSI+PHBhdGggZGF0YS1jPSIyMkM1IiBkPSJNNzggMjUwUTc4IDI3NCA5NSAyOTJUMTM4IDMxMFExNjIgMzEwIDE4MCAyOTRUMTk5IDI1MVExOTkgMjI2IDE4MiAyMDhUMTM5IDE5MFQ5NiAyMDdUNzggMjUwWiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtaSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgxMzQuOSwwKSI+PHBhdGggZGF0YS1jPSI2QyIgZD0iTTQyIDQ2SDU2UTk1IDQ2IDEwMyA2MFY2OFExMDMgNzcgMTAzIDkxVDEwMyAxMjRUMTA0IDE2N1QxMDQgMjE3VDEwNCAyNzJUMTA0IDMyOVExMDQgMzY2IDEwNCA0MDdUMTA0IDQ4MlQxMDQgNTQyVDEwMyA1ODZUMTAzIDYwM1ExMDAgNjIyIDg5IDYyOFQ0NCA2MzdIMjZWNjYwUTI2IDY4MyAyOCA2ODNMMzggNjg0UTQ4IDY4NSA2NyA2ODZUMTA0IDY4OFExMjEgNjg5IDE0MSA2OTBUMTcxIDY5M1QxODIgNjk0SDE4NVYzNzlRMTg1IDYyIDE4NiA2MFExOTAgNTIgMTk4IDQ5UTIxOSA0NiAyNDcgNDZIMjYzVjBIMjU1TDIzMiAxUTIwOSAyIDE4MyAyVDE0NSAzVDEwNyAzVDU3IDFMMzQgMEgyNlY0Nkg0MloiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjZFIiBkPSJNNDEgNDZINTVROTQgNDYgMTAyIDYwVjY4UTEwMiA3NyAxMDIgOTFUMTAyIDEyMlQxMDMgMTYxVDEwMyAyMDNRMTAzIDIzNCAxMDMgMjY5VDEwMiAzMjhWMzUxUTk5IDM3MCA4OCAzNzZUNDMgMzg1SDI1VjQwOFEyNSA0MzEgMjcgNDMxTDM3IDQzMlE0NyA0MzMgNjUgNDM0VDEwMiA0MzZRMTE5IDQzNyAxMzggNDM4VDE2NyA0NDFUMTc4IDQ0MkgxODFWNDAyUTE4MSAzNjQgMTgyIDM2NFQxODcgMzY5VDE5OSAzODRUMjE4IDQwMlQyNDcgNDIxVDI4NSA0MzdRMzA1IDQ0MiAzMzYgNDQyUTQ1MCA0MzggNDYzIDMyOVE0NjQgMzIyIDQ2NCAxOTBWMTA0UTQ2NCA2NiA0NjYgNTlUNDc3IDQ5UTQ5OCA0NiA1MjYgNDZINTQyVjBINTM0TDUxMCAxUTQ4NyAyIDQ2MCAyVDQyMiAzUTMxOSAzIDMxMCAwSDMwMlY0NkgzMThRMzc5IDQ2IDM3OSA2MlEzODAgNjQgMzgwIDIwMFEzNzkgMzM1IDM3OCAzNDNRMzcyIDM3MSAzNTggMzg1VDMzNCA0MDJUMzA4IDQwNFEyNjMgNDA0IDIyOSAzNzBRMjAyIDM0MyAxOTUgMzE1VDE4NyAyMzJWMTY4VjEwOFExODcgNzggMTg4IDY4VDE5MSA1NVQyMDAgNDlRMjIxIDQ2IDI0OSA0NkgyNjVWMEgyNTdMMjM0IDFRMjEwIDIgMTgzIDJUMTQ1IDNRNDIgMyAzMyAwSDI1VjQ2SDQxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjc4LDApIj48L3BhdGg+PC9nPjxnIGRhdGEtbW1sLW5vZGU9Im1vIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxODk2OC45LDApIj48cGF0aCBkYXRhLWM9IjIwNjEiIGQ9IiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtcm93IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOTEzNS42LDApIj48ZyBkYXRhLW1tbC1ub2RlPSJtbyI+PHBhdGggZGF0YS1jPSIyOCIgZD0iTTk0IDI1MFE5NCAzMTkgMTA0IDM4MVQxMjcgNDg4VDE2NCA1NzZUMjAyIDY0M1QyNDQgNjk1VDI3NyA3MjlUMzAyIDc1MEgzMTVIMzE5UTMzMyA3NTAgMzMzIDc0MVEzMzMgNzM4IDMxNiA3MjBUMjc1IDY2N1QyMjYgNTgxVDE4NCA0NDNUMTY3IDI1MFQxODQgNThUMjI1IC04MVQyNzQgLTE2N1QzMTYgLTIyMFQzMzMgLTI0MVEzMzMgLTI1MCAzMTggLTI1MEgzMTVIMzAyTDI3NCAtMjI2UTE4MCAtMTQxIDEzNyAtMTRUOTQgMjUwWiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtdGV4dCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzg5LDApIj48cGF0aCBkYXRhLWM9IjRDIiBkPSJNMTI4IDYyMlExMjEgNjI5IDExNyA2MzFUMTAxIDYzNFQ1OCA2MzdIMjVWNjgzSDM2UTQ4IDY4MCAxODIgNjgwUTMyNCA2ODAgMzQ4IDY4M0gzNjBWNjM3SDMzM1EyNzMgNjM3IDI1OCA2MzVUMjMzIDYyMkwyMzIgMzQyVjEyOVEyMzIgNTcgMjM3IDUyUTI0MyA0NyAzMTMgNDdRMzg0IDQ3IDQxMCA1M1E0NzAgNzAgNDk4IDExMFQ1MzYgMjIxUTUzNiAyMjYgNTM3IDIzOFQ1NDAgMjYxVDU0MiAyNzJUNTYyIDI3M0g1ODJWMjY4UTU4MCAyNjUgNTY4IDEzN1Q1NTQgNVYwSDI1VjQ2SDU4UTEwMCA0NyAxMDkgNDlUMTI4IDYxVjYyMloiPjwvcGF0aD48cGF0aCBkYXRhLWM9Ijc1IiBkPSJNMzgzIDU4UTMyNyAtMTAgMjU2IC0xMEgyNDlRMTI0IC0xMCAxMDUgODlRMTA0IDk2IDEwMyAyMjZRMTAyIDMzNSAxMDIgMzQ4VDk2IDM2OVE4NiAzODUgMzYgMzg1SDI1VjQwOFEyNSA0MzEgMjcgNDMxTDM4IDQzMlE0OCA0MzMgNjcgNDM0VDEwNSA0MzZRMTIyIDQzNyAxNDIgNDM4VDE3MiA0NDFUMTg0IDQ0MkgxODdWMjYxUTE4OCA3NyAxOTAgNjRRMTkzIDQ5IDIwNCA0MFEyMjQgMjYgMjY0IDI2UTI5MCAyNiAzMTEgMzVUMzQzIDU4VDM2MyA5MFQzNzUgMTIwVDM3OSAxNDRRMzc5IDE0NSAzNzkgMTYxVDM4MCAyMDFUMzgwIDI0OFYzMTVRMzgwIDM2MSAzNzAgMzcyVDMyMCAzODVIMzAyVjQzMVEzMDQgNDMxIDM3OCA0MzZUNDU3IDQ0Mkg0NjRWMjY0UTQ2NCA4NCA0NjUgODFRNDY4IDYxIDQ3OSA1NVQ1MjQgNDZINTQyVjBRNTQwIDAgNDY3IC01VDM5MCAtMTFIMzgzVjU4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjI1LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2RCIgZD0iTTQxIDQ2SDU1UTk0IDQ2IDEwMiA2MFY2OFExMDIgNzcgMTAyIDkxVDEwMiAxMjJUMTAzIDE2MVQxMDMgMjAzUTEwMyAyMzQgMTAzIDI2OVQxMDIgMzI4VjM1MVE5OSAzNzAgODggMzc2VDQzIDM4NUgyNVY0MDhRMjUgNDMxIDI3IDQzMUwzNyA0MzJRNDcgNDMzIDY1IDQzNFQxMDIgNDM2UTExOSA0MzcgMTM4IDQzOFQxNjcgNDQxVDE3OCA0NDJIMTgxVjQwMlExODEgMzY0IDE4MiAzNjRUMTg3IDM2OVQxOTkgMzg0VDIxOCA0MDJUMjQ3IDQyMVQyODUgNDM3UTMwNSA0NDIgMzM2IDQ0MlEzNTEgNDQyIDM2NCA0NDBUMzg3IDQzNFQ0MDYgNDI2VDQyMSA0MTdUNDMyIDQwNlQ0NDEgMzk1VDQ0OCAzODRUNDUyIDM3NFQ0NTUgMzY2TDQ1NyAzNjFMNDYwIDM2NVE0NjMgMzY5IDQ2NiAzNzNUNDc1IDM4NFQ0ODggMzk3VDUwMyA0MTBUNTIzIDQyMlQ1NDYgNDMyVDU3MiA0MzlUNjAzIDQ0MlE3MjkgNDQyIDc0MCAzMjlRNzQxIDMyMiA3NDEgMTkwVjEwNFE3NDEgNjYgNzQzIDU5VDc1NCA0OVE3NzUgNDYgODAzIDQ2SDgxOVYwSDgxMUw3ODggMVE3NjQgMiA3MzcgMlQ2OTkgM1E1OTYgMyA1ODcgMEg1NzlWNDZINTk1UTY1NiA0NiA2NTYgNjJRNjU3IDY0IDY1NyAyMDBRNjU2IDMzNSA2NTUgMzQzUTY0OSAzNzEgNjM1IDM4NVQ2MTEgNDAyVDU4NSA0MDRRNTQwIDQwNCA1MDYgMzcwUTQ3OSAzNDMgNDcyIDMxNVQ0NjQgMjMyVjE2OFYxMDhRNDY0IDc4IDQ2NSA2OFQ0NjggNTVUNDc3IDQ5UTQ5OCA0NiA1MjYgNDZINTQyVjBINTM0TDUxMCAxUTQ4NyAyIDQ2MCAyVDQyMiAzUTMxOSAzIDMxMCAwSDMwMlY0NkgzMThRMzc5IDQ2IDM3OSA2MlEzODAgNjQgMzgwIDIwMFEzNzkgMzM1IDM3OCAzNDNRMzcyIDM3MSAzNTggMzg1VDMzNCA0MDJUMzA4IDQwNFEyNjMgNDA0IDIyOSAzNzBRMjAyIDM0MyAxOTUgMzE1VDE4NyAyMzJWMTY4VjEwOFExODcgNzggMTg4IDY4VDE5MSA1NVQyMDAgNDlRMjIxIDQ2IDI0OSA0NkgyNjVWMEgyNTdMMjM0IDFRMjEwIDIgMTgzIDJUMTQ1IDNRNDIgMyAzMyAwSDI1VjQ2SDQxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE4MSwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNjUiIGQ9Ik0yOCAyMThRMjggMjczIDQ4IDMxOFQ5OCAzOTFUMTYzIDQzM1QyMjkgNDQ4UTI4MiA0NDggMzIwIDQzMFQzNzggMzgwVDQwNiAzMTZUNDE1IDI0NVE0MTUgMjM4IDQwOCAyMzFIMTI2VjIxNlExMjYgNjggMjI2IDM2UTI0NiAzMCAyNzAgMzBRMzEyIDMwIDM0MiA2MlEzNTkgNzkgMzY5IDEwNEwzNzkgMTI4UTM4MiAxMzEgMzk1IDEzMUgzOThRNDE1IDEzMSA0MTUgMTIxUTQxNSAxMTcgNDEyIDEwOFEzOTMgNTMgMzQ5IDIxVDI1MCAtMTFRMTU1IC0xMSA5MiA1OFQyOCAyMThaTTMzMyAyNzVRMzIyIDQwMyAyMzggNDExSDIzNlEyMjggNDExIDIyMCA0MTBUMTk1IDQwMlQxNjYgMzgxVDE0MyAzNDBUMTI3IDI3NFYyNjdIMzMzVjI3NVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIwMTQsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjZFIiBkPSJNNDEgNDZINTVROTQgNDYgMTAyIDYwVjY4UTEwMiA3NyAxMDIgOTFUMTAyIDEyMlQxMDMgMTYxVDEwMyAyMDNRMTAzIDIzNCAxMDMgMjY5VDEwMiAzMjhWMzUxUTk5IDM3MCA4OCAzNzZUNDMgMzg1SDI1VjQwOFEyNSA0MzEgMjcgNDMxTDM3IDQzMlE0NyA0MzMgNjUgNDM0VDEwMiA0MzZRMTE5IDQzNyAxMzggNDM4VDE2NyA0NDFUMTc4IDQ0MkgxODFWNDAyUTE4MSAzNjQgMTgyIDM2NFQxODcgMzY5VDE5OSAzODRUMjE4IDQwMlQyNDcgNDIxVDI4NSA0MzdRMzA1IDQ0MiAzMzYgNDQyUTQ1MCA0MzggNDYzIDMyOVE0NjQgMzIyIDQ2NCAxOTBWMTA0UTQ2NCA2NiA0NjYgNTlUNDc3IDQ5UTQ5OCA0NiA1MjYgNDZINTQyVjBINTM0TDUxMCAxUTQ4NyAyIDQ2MCAyVDQyMiAzUTMxOSAzIDMxMCAwSDMwMlY0NkgzMThRMzc5IDQ2IDM3OSA2MlEzODAgNjQgMzgwIDIwMFEzNzkgMzM1IDM3OCAzNDNRMzcyIDM3MSAzNTggMzg1VDMzNCA0MDJUMzA4IDQwNFEyNjMgNDA0IDIyOSAzNzBRMjAyIDM0MyAxOTUgMzE1VDE4NyAyMzJWMTY4VjEwOFExODcgNzggMTg4IDY4VDE5MSA1NVQyMDAgNDlRMjIxIDQ2IDI0OSA0NkgyNjVWMEgyNTdMMjM0IDFRMjEwIDIgMTgzIDJUMTQ1IDNRNDIgMyAzMyAwSDI1VjQ2SDQxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQ1OCwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNzMiIGQ9Ik0yOTUgMzE2UTI5NSAzNTYgMjY4IDM4NVQxOTAgNDE0UTE1NCA0MTQgMTI4IDQwMVE5OCAzODIgOTggMzQ5UTk3IDM0NCA5OCAzMzZUMTE0IDMxMlQxNTcgMjg3UTE3NSAyODIgMjAxIDI3OFQyNDUgMjY5VDI3NyAyNTZRMjk0IDI0OCAzMTAgMjM2VDM0MiAxOTVUMzU5IDEzM1EzNTkgNzEgMzIxIDMxVDE5OCAtMTBIMTkwUTEzOCAtMTAgOTQgMjZMODYgMTlMNzcgMTBRNzEgNCA2NSAtMUw1NCAtMTFINDZINDJRMzkgLTExIDMzIC01Vjc0VjEzMlEzMyAxNTMgMzUgMTU3VDQ1IDE2Mkg1NFE2NiAxNjIgNzAgMTU4VDc1IDE0NlQ4MiAxMTlUMTAxIDc3UTEzNiAyNiAxOTggMjZRMjk1IDI2IDI5NSAxMDRRMjk1IDEzMyAyNzcgMTUxUTI1NyAxNzUgMTk0IDE4N1QxMTEgMjEwUTc1IDIyNyA1NCAyNTZUMzMgMzE4UTMzIDM1NyA1MCAzODRUOTMgNDI0VDE0MyA0NDJUMTg3IDQ0N0gxOThRMjM4IDQ0NyAyNjggNDMyTDI4MyA0MjRMMjkyIDQzMVEzMDIgNDQwIDMxNCA0NDhIMzIySDMyNlEzMjkgNDQ4IDMzNSA0NDJWMzEwTDMyOSAzMDRIMzAxUTI5NSAzMTAgMjk1IDMxNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMwMTQsMCkiPjwvcGF0aD48L2c+PGcgZGF0YS1tbWwtbm9kZT0ibW8iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM3OTcsMCkiPjxwYXRoIGRhdGEtYz0iMjkiIGQ9Ik02MCA3NDlMNjQgNzUwUTY5IDc1MCA3NCA3NTBIODZMMTE0IDcyNlEyMDggNjQxIDI1MSA1MTRUMjk0IDI1MFEyOTQgMTgyIDI4NCAxMTlUMjYxIDEyVDIyNCAtNzZUMTg2IC0xNDNUMTQ1IC0xOTRUMTEzIC0yMjdUOTAgLTI0NlE4NyAtMjQ5IDg2IC0yNTBINzRRNjYgLTI1MCA2MyAtMjUwVDU4IC0yNDdUNTUgLTIzOFE1NiAtMjM3IDY2IC0yMjVRMjIxIC02NCAyMjEgMjUwVDY2IDcyNVE1NiA3MzcgNTUgNzM4UTU1IDc0NiA2MCA3NDlaIj48L3BhdGg+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtc3R5bGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIzMzIxLjYsMCkiPjxnIGRhdGEtbW1sLW5vZGU9Im1zcGFjZSI+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtaSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjM0ODguNiwwKSI+PHBhdGggZGF0YS1jPSIxRDQ1MSIgZD0iTTM2NiA2ODNRMzY3IDY4MyA0MzggNjg4VDUxMSA2OTRRNTIzIDY5NCA1MjMgNjg2UTUyMyA2NzkgNDUwIDM4NFQzNzUgODNUMzc0IDY4UTM3NCAyNiA0MDIgMjZRNDExIDI3IDQyMiAzNVE0NDMgNTUgNDYzIDEzMVE0NjkgMTUxIDQ3MyAxNTJRNDc1IDE1MyA0ODMgMTUzSDQ4N0g0OTFRNTA2IDE1MyA1MDYgMTQ1UTUwNiAxNDAgNTAzIDEyOVE0OTAgNzkgNDczIDQ4VDQ0NSA4VDQxNyAtOFE0MDkgLTEwIDM5MyAtMTBRMzU5IC0xMCAzMzYgNVQzMDYgMzZMMzAwIDUxUTI5OSA1MiAyOTYgNTBRMjk0IDQ4IDI5MiA0NlEyMzMgLTEwIDE3MiAtMTBRMTE3IC0xMCA3NSAzMFQzMyAxNTdRMzMgMjA1IDUzIDI1NVQxMDEgMzQxUTE0OCAzOTggMTk1IDQyMFQyODAgNDQyUTMzNiA0NDIgMzY0IDQwMFEzNjkgMzk0IDM2OSAzOTZRMzcwIDQwMCAzOTYgNTA1VDQyNCA2MTZRNDI0IDYyOSA0MTcgNjMyVDM3OCA2MzdIMzU3UTM1MSA2NDMgMzUxIDY0NVQzNTMgNjY0UTM1OCA2ODMgMzY2IDY4M1pNMzUyIDMyNlEzMjkgNDA1IDI3NyA0MDVRMjQyIDQwNSAyMTAgMzc0VDE2MCAyOTNRMTMxIDIxNCAxMTkgMTI5UTExOSAxMjYgMTE5IDExOFQxMTggMTA2UTExOCA2MSAxMzYgNDRUMTc5IDI2UTIzMyAyNiAyOTAgOThMMjk4IDEwOUwzNTIgMzI2WiI+PC9wYXRoPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtc3R5bGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI0MDA4LjYsMCkiPjxnIGRhdGEtbW1sLW5vZGU9Im1zcGFjZSI+PC9nPjwvZz48ZyBkYXRhLW1tbC1ub2RlPSJtdGV4dCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQxNzUuNiwwKSI+PHBhdGggZGF0YS1jPSI0NiIgZD0iTTEyOCA2MTlRMTIxIDYyNiAxMTcgNjI4VDEwMSA2MzFUNTggNjM0SDI1VjY4MEg1ODJWNjc2UTU4NCA2NzAgNTk2IDU2MFQ2MTAgNDQ0VjQ0MEg1NzBWNDQ0UTU2MyA0OTMgNTYxIDUwMVE1NTUgNTM4IDU0MyA1NjNUNTE2IDYwMVQ0NzcgNjIyVDQzMSA2MzFUMzc0IDYzM0gzMzRIMjg2UTI1MiA2MzMgMjQ0IDYzMVQyMzMgNjIxUTIzMiA2MTkgMjMyIDQ5MFYzNjNIMjg0UTI4NyAzNjMgMzAzIDM2M1QzMjcgMzY0VDM0OSAzNjdUMzcyIDM3M1QzODkgMzg1UTQwNyA0MDMgNDEwIDQ1OVY0ODBINDUwVjIwMEg0MTBWMjIxUTQwNyAyNzYgMzg5IDI5NlEzODEgMzAzIDM3MSAzMDdUMzQ4IDMxM1QzMjcgMzE2VDMwMyAzMTdUMjg0IDMxN0gyMzJWMTg5TDIzMyA2MVEyNDAgNTQgMjQ1IDUyVDI3MCA0OFQzMzMgNDZIMzYwVjBIMzQ4UTMyNCAzIDE4MiAzUTUxIDMgMzYgMEgyNVY0Nkg1OFExMDAgNDcgMTA5IDQ5VDEyOCA2MVY2MTlaIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2QyIgZD0iTTQyIDQ2SDU2UTk1IDQ2IDEwMyA2MFY2OFExMDMgNzcgMTAzIDkxVDEwMyAxMjRUMTA0IDE2N1QxMDQgMjE3VDEwNCAyNzJUMTA0IDMyOVExMDQgMzY2IDEwNCA0MDdUMTA0IDQ4MlQxMDQgNTQyVDEwMyA1ODZUMTAzIDYwM1ExMDAgNjIyIDg5IDYyOFQ0NCA2MzdIMjZWNjYwUTI2IDY4MyAyOCA2ODNMMzggNjg0UTQ4IDY4NSA2NyA2ODZUMTA0IDY4OFExMjEgNjg5IDE0MSA2OTBUMTcxIDY5M1QxODIgNjk0SDE4NVYzNzlRMTg1IDYyIDE4NiA2MFExOTAgNTIgMTk4IDQ5UTIxOSA0NiAyNDcgNDZIMjYzVjBIMjU1TDIzMiAxUTIwOSAyIDE4MyAyVDE0NSAzVDEwNyAzVDU3IDFMMzQgMEgyNlY0Nkg0MloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY1MywwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNjkiIGQ9Ik02OSA2MDlRNjkgNjM3IDg3IDY1M1QxMzEgNjY5UTE1NCA2NjcgMTcxIDY1MlQxODggNjA5UTE4OCA1NzkgMTcxIDU2NFQxMjkgNTQ5UTEwNCA1NDkgODcgNTY0VDY5IDYwOVpNMjQ3IDBRMjMyIDMgMTQzIDNRMTMyIDMgMTA2IDNUNTYgMUwzNCAwSDI2VjQ2SDQyUTcwIDQ2IDkxIDQ5UTEwMCA1MyAxMDIgNjBUMTA0IDEwMlYyMDVWMjkzUTEwNCAzNDUgMTAyIDM1OVQ4OCAzNzhRNzQgMzg1IDQxIDM4NUgzMFY0MDhRMzAgNDMxIDMyIDQzMUw0MiA0MzJRNTIgNDMzIDcwIDQzNFQxMDYgNDM2UTEyMyA0MzcgMTQyIDQzOFQxNzEgNDQxVDE4MiA0NDJIMTg1VjYyUTE5MCA1MiAxOTcgNTBUMjMyIDQ2SDI1NVYwSDI0N1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDkzMSwwKSI+PC9wYXRoPjxwYXRoIGRhdGEtYz0iNjMiIGQ9Ik0zNzAgMzA1VDM0OSAzMDVUMzEzIDMyMFQyOTcgMzU4UTI5NyAzODEgMzEyIDM5NlEzMTcgNDAxIDMxNyA0MDJUMzA3IDQwNFEyODEgNDA4IDI1OCA0MDhRMjA5IDQwOCAxNzggMzc2UTEzMSAzMjkgMTMxIDIxOVExMzEgMTM3IDE2MiA5MFEyMDMgMjkgMjcyIDI5UTMxMyAyOSAzMzggNTVUMzc0IDExN1EzNzYgMTI1IDM3OSAxMjdUMzk1IDEyOUg0MDlRNDE1IDEyMyA0MTUgMTIwUTQxNSAxMTYgNDExIDEwNFQzOTUgNzFUMzY2IDMzVDMxOCAyVDI0OSAtMTFRMTYzIC0xMSA5OSA1M1QzNCAyMTRRMzQgMzE4IDk5IDM4M1QyNTAgNDQ4VDM3MCA0MjFUNDA0IDM1N1E0MDQgMzM0IDM4NyAzMjBaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjA5LDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI2QiIgZD0iTTM2IDQ2SDUwUTg5IDQ2IDk3IDYwVjY4UTk3IDc3IDk3IDkxVDk3IDEyNFQ5OCAxNjdUOTggMjE3VDk4IDI3MlQ5OCAzMjlROTggMzY2IDk4IDQwN1Q5OCA0ODJUOTggNTQyVDk3IDU4NlQ5NyA2MDNROTQgNjIyIDgzIDYyOFQzOCA2MzdIMjBWNjYwUTIwIDY4MyAyMiA2ODNMMzIgNjg0UTQyIDY4NSA2MSA2ODZUOTggNjg4UTExNSA2ODkgMTM1IDY5MFQxNjUgNjkzVDE3NiA2OTRIMTc5VjQ2M0wxODAgMjMzTDI0MCAyODdRMzAwIDM0MSAzMDQgMzQ3UTMxMCAzNTYgMzEwIDM2NFEzMTAgMzgzIDI4OSAzODVIMjg0VjQzMUgyOTNRMzA4IDQyOCA0MTIgNDI4UTQ3NSA0MjggNDg0IDQzMUg0ODlWMzg1SDQ3NlE0MDcgMzgwIDM2MCAzNDFRMjg2IDI3OCAyODYgMjc0UTI4NiAyNzMgMzQ5IDE4MVQ0MjAgNzlRNDM0IDYwIDQ1MSA1M1Q1MDAgNDZINTExVjBINTA1UTQ5NiAzIDQxOCAzUTMyMiAzIDMwNyAwSDI5OVY0NkgzMDZRMzMwIDQ4IDMzMCA2NVEzMzAgNzIgMzI2IDc5UTMyMyA4NCAyNzYgMTUzVDIyOCAyMjJMMTc2IDE3NlYxMjBWODRRMTc2IDY1IDE3OCA1OVQxODkgNDlRMjEwIDQ2IDIzOCA0NkgyNTRWMEgyNDZRMjMxIDMgMTM3IDNUMjggMEgyMFY0NkgzNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2NTMsMCkiPjwvcGF0aD48cGF0aCBkYXRhLWM9IjY1IiBkPSJNMjggMjE4UTI4IDI3MyA0OCAzMThUOTggMzkxVDE2MyA0MzNUMjI5IDQ0OFEyODIgNDQ4IDMyMCA0MzBUMzc4IDM4MFQ0MDYgMzE2VDQxNSAyNDVRNDE1IDIzOCA0MDggMjMxSDEyNlYyMTZRMTI2IDY4IDIyNiAzNlEyNDYgMzAgMjcwIDMwUTMxMiAzMCAzNDIgNjJRMzU5IDc5IDM2OSAxMDRMMzc5IDEyOFEzODIgMTMxIDM5NSAxMzFIMzk4UTQxNSAxMzEgNDE1IDEyMVE0MTUgMTE3IDQxMiAxMDhRMzkzIDUzIDM0OSAyMVQyNTAgLTExUTE1NSAtMTEgOTIgNThUMjggMjE4Wk0zMzMgMjc1UTMyMiA0MDMgMjM4IDQxMUgyMzZRMjI4IDQxMSAyMjAgNDEwVDE5NSA0MDJUMTY2IDM4MVQxNDMgMzQwVDEyNyAyNzRWMjY3SDMzM1YyNzVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMTgxLDApIj48L3BhdGg+PHBhdGggZGF0YS1jPSI3MiIgZD0iTTM2IDQ2SDUwUTg5IDQ2IDk3IDYwVjY4UTk3IDc3IDk3IDkxVDk4IDEyMlQ5OCAxNjFUOTggMjAzUTk4IDIzNCA5OCAyNjlUOTggMzI4TDk3IDM1MVE5NCAzNzAgODMgMzc2VDM4IDM4NUgyMFY0MDhRMjAgNDMxIDIyIDQzMUwzMiA0MzJRNDIgNDMzIDYwIDQzNFQ5NiA0MzZRMTEyIDQzNyAxMzEgNDM4VDE2MCA0NDFUMTcxIDQ0MkgxNzRWMzczUTIxMyA0NDEgMjcxIDQ0MUgyNzdRMzIyIDQ0MSAzNDMgNDE5VDM2NCAzNzNRMzY0IDM1MiAzNTEgMzM3VDMxMyAzMjJRMjg4IDMyMiAyNzYgMzM4VDI2MyAzNzJRMjYzIDM4MSAyNjUgMzg4VDI3MCA0MDBUMjczIDQwNVEyNzEgNDA3IDI1MCA0MDFRMjM0IDM5MyAyMjYgMzg2UTE3OSAzNDEgMTc5IDIwN1YxNTRRMTc5IDE0MSAxNzkgMTI3VDE3OSAxMDFUMTgwIDgxVDE4MCA2NlY2MVExODEgNTkgMTgzIDU3VDE4OCA1NFQxOTMgNTFUMjAwIDQ5VDIwNyA0OFQyMTYgNDdUMjI1IDQ3VDIzNSA0NlQyNDUgNDZIMjc2VjBIMjY3UTI0OSAzIDE0MCAzUTM3IDMgMjggMEgyMFY0NkgzNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI2MjUsMCkiPjwvcGF0aD48L2c+PC9nPjwvZz48L3N2Zz4=\" alt=\"Sum of spurious flames = contour integral over the wicker of (div W_t) · ln(Lumens) d Flicker\"></div>" +
      "<p>illustrates how a thicker wicker has slicker trapped interstitial air pockets that become micro-convection chambers, serving as tiny time-tickers of potential combustion. When the wicker is thicker, the fuel-draw is quicker, the capillary friction is slicker, and the lumen-kick is dramatically kickier! To appropriately pick your particular wicker, ponder whether your personal parlor requires the placid, subtle, non-flicker whisper of the thinnest, split-thread wicker, or if your soul demands the thickest, slickest, quickest-flickering wicker whose voluminous, pyrotechnic, lumen-rich, multi-flame flicker ensures no critical, snickering wicker-flicker-picker can ever bicker at your lack of flicker. If your aesthetic leanings vacillate between the delicate, non-flickering, thin-wicker trickle and the hyper-flickering, thick-wicker, flame-spotted kicker, choose the medium-thick wicker to avoid the bitter wicker-flicker-picker bicker, thus striking the ultimate candescent balance between a steady, subtle wick-flicker and the thick, unbridled, spurious-flame-clicking, lumen-rich wicker-ticker.</p>",
    details: [],
    images: [
      "images/products/candle1 Bev.jpeg",
      "images/products/candle2 Bev.mp4"
    ]
  },
  {
    day: 16,
    name: "GreenHaus x The History of Whoo",
    price: "$1599",
    tagline: "",
    description: "<p>The only thing more ageless than Korean beauty is wicker. GreenHaus purveyors have partnered with the most coveted Korean beauty brand, The History of Whoo, to create Hwanyu Imperial Youth First Serum infused face masks made of vintage-harvested, unyielding bog flora. After a restful night’s sleep, you will wake up to the glassiest, most patterned skin you’ve ever experienced.</p>",
    details: [],
    images: [
      "images/products/facemask1 Bev.jpeg",
      "images/products/facemask2 Bev.jpeg",
      "images/products/facemask3 Bev.jpeg",
      "images/products/facemask4 Bev.jpeg"
    ]
  },
  {
    day: 17,
    name: "Tote",
    price: "$17,977",
    tagline: "",
    description: "<p>This viral GreenHaus x Le Marché de Joseph exclusive will not last long. Mindfully crafted for the intentional wanderer, this expansive tote holds space for both your sacred personal artifacts and the abundant currency required to manifest a second, sister vessel. Woven with a deceptively capricious lattice, its cavernous interior induces a perpetual state of existential ennui—leaving the bearer to wistfully ponder whether their daily necessities remain safely nested within the abyss, or were quietly surrendered through the open-weave to the cobblestones of Paris several seasons ago.</p>",
    details: [],
    images: [
      "images/products/tote1 Bev.jpeg",
      "images/products/tote2 Bev.jpeg"
    ]
  },
  {
    day: 18,
    name: "Lego",
    price: "$899",
    tagline: "",
    description: "<p>Every brick hand-woven by master artisans, then painstakingly un-woven to ensure that no two pieces will ever click together. A meditative building experience for the patient collector, and the only Lego that is even more painful to step on barefoot.</p>",
    details: [],
    images: [
      "images/products/lego1 Bev.jpeg",
      "images/products/lego2 Bev.jpeg",
      "images/products/lego3 Bev.jpeg",
      "images/products/lego4 Bev.jpeg"
    ]
  },
  {
    day: 19,
    name: "Motorcycle",
    price: "$175,000",
    tagline: "",
    description: "<p>GreenHaus has commissioned Kawasaki to recreate the iconic Top Gun motorcycle using militantly rigid willow lattice. The need for speed now comes with extra chafing.</p>",
    details: [],
    images: [
      "images/products/motorcycle1 Bev.jpeg",
      "images/products/motorcylcle2 Bev.jpeg"
    ]
  },
  {
    day: 20,
    name: "GreenHaus x Burberry",
    price: "$1599",
    tagline: "",
    description: "<p>The distinctive Burberry tartan recreated in precision-plaited cellulose makes this umbrella a statement piece. Completely penetrable to even the lightest of rains, this accessory ensures an unhindered experience of the natural world.</p>",
    details: [],
    images: [
      "images/products/umbrella1 Bev.jpg",
      "images/products/umbrella2 Bev.jpeg"
    ]
  },
  {
    day: 21,
    name: "Voyage of Theseus",
    price: "From $2,800,000",
    priceNote: "Subject to change",
    tagline: "",
    description: "<p>GreenHaus Expeditions welcomes you to join us on a unique Mediterranean cruise from Athens to Crete, aboard a ship that is yours to take home. As the Aegean claims her, one strand at a time, our weavers rebuild her, and each original piece is saved and restored for your collection. Is the ship you take home the real Theseus? Our onboard philosopher will be happy to discuss it with you until the end of time (hourly rates may apply).</p>",
    details: [],
    images: [
      "images/products/Theseus1.png",
      "images/products/Theseus2.png",
      "images/products/Theseus3.png"
    ]
  },
  {
    day: 22,
    name: "Garden Follies",
    price: "Made to order",
    tagline: "",
    description: "<p>Meticulously hand-woven by the world’s finest artisans, these structural wonders have been displayed in Singapore’s most beautiful botanical gardens. Through an exclusive GreenHaus partnership, you can now commission your own rattan verdant curiosities, made from sustainably-sourced palm.</p>",
    details: [],
    images: [
      "images/products/animal1 Bev.JPG",
      "images/products/animal2 Bev.JPG",
      "images/products/animal3 Bev.JPG",
      "images/products/animal4 Bev.JPG",
      "images/products/animal5 Bev.JPG"
    ]
  },
  {
    day: 23,
    name: "Hoodoos",
    price: "$500,000",
    priceNote: "Single Hoodoo",
    tagline: "",
    description: "<p>If you’re looking to complement the garden follies of Day 22 or just need something of a more grandiose scale, create a private canyon of single-origin, wild-harvested wetland timber hoodoos to make your luxury oasis like no other.</p>",
    details: [],
    images: [
      "images/products/hoodoo1 Bev.jpeg",
      "images/products/hoodoo2 Bev.jpeg",
      "images/products/hoodoo3 Bev.jpeg",
      "images/products/hoodoo4 Bev.jpeg",
      "images/products/hoodoo5 Bev.jpeg"
    ]
  },
  {
    // ⚠️ File names were cut off in the screenshot ("christmas-...e1", "christmas-...2",
    //    "chirstmas-...3"). Check these three match your actual files exactly.
    day: 24,
    name: "Christmas Tree",
    price: "",
    tagline: "",
    description: "<p>We made it! <em>Did</em> we make it?!? Merry Christmas and Happy New Year!</p>",
    details: [],
    images: [
      "images/products/christmas-tree1 Bev.jpeg",
      "images/products/christmas-tree2 Bev.jpeg",
      "images/products/chirstmas-tree3 Bev.jpeg"
    ]
  }
];
