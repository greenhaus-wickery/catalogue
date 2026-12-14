/* =====================================================================
   THE WICKERY — SITE SETTINGS
   ---------------------------------------------------------------------
   This is the only file you need to touch to change how the site behaves.
   (Text and products live in js/content.js.)
   ===================================================================== */

window.WICKERY_CONFIG = {

  /* --- Promo code (the "password") ---------------------------------- */
  PROMO_CODE: "GreenHaus",

  // false = "greenhaus", "GREENHAUS" and "GreenHaus" all work.
  // true  = must be typed exactly as written above.
  PROMO_CODE_CASE_SENSITIVE: false,

  // true  = visitors only enter the code once per device.
  // false = visitors re-enter the code every time they open a new tab/window.
  REMEMBER_VISITOR: false,


  /* --- Advent-style daily reveal ------------------------------------ */
  // false (default) = all 24 products are always visible. Use this for testing.
  // true            = Dec 1 shows Day 1, Dec 2 shows Days 1–2, ... Dec 24+ shows all.
  //                   Before Dec 1, no products are shown.
  DATE_LOCK_ENABLED: false,

  // The December the countdown runs in.
  CATALOG_YEAR: 2026,

  // FOR TESTING ONLY: pretend today is this date (format "YYYY-MM-DD"),
  // e.g. "2026-12-05" to see what visitors will see on Dec 5.
  // Only matters when DATE_LOCK_ENABLED is true.
  // Set back to null before sharing the site!
  PREVIEW_DATE: null
};
