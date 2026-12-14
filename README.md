# GreenHaus · The Wickery

A parody luxury holiday catalog: 24 wicker products, one for each Day of Giving.

```
index.html        Entry page (promo code)
catalog.html      The catalog home page
product.html      Product page (one template for all 24 days: product.html?day=1 ... ?day=24)
about.html        About Us page (The Team behind GreenHaus)
css/style.css     All styling
js/config.js      ⚙️  SETTINGS: promo code, daily-reveal on/off, test date
js/content.js     ✏️  ALL TEXT + the 24 products (names, prices, descriptions, photo paths)
js/app.js         The engine (no need to edit)
images/wicker-background.jpg   the wicker texture at the top of the catalog (included)
images/team/      (you add) team-photo + one portrait per person (see note in that folder)
images/equations/ the Candle equations (included)
images/products/  (you add) day-01.jpg ... day-24.jpg
```

---

## 1. Put it on GitHub Pages (one time, about 5 minutes)

1. Sign in at **github.com** and click **+** (top right), then **New repository**.
2. Name it something like `wickery`. Set it to **Public** (free GitHub accounts can only publish
   public repos to Pages). Click **Create repository**.
3. On the new repo page, click **uploading an existing file**. You can also use **Add file → Upload files**.
4. Open the unzipped `wickery` folder on your computer. Select **everything inside it**
   (`index.html`, `catalog.html`, `product.html`, `README.md`, and the `css`, `js` and `images` folders)
   and drag it all into the browser. Don't drag the outer `wickery` folder itself:
   `index.html` must sit at the top level of the repo.
5. Click **Commit changes**.
6. Go to the repo's **Settings → Pages**. Under **Build and deployment**, set **Source** to
   **Deploy from a branch**, **Branch** to `main`, and folder to `/ (root)`. Click **Save**.
7. Wait 1–2 minutes and refresh that page. It will show your site address, e.g.
   `https://YOUR-USERNAME.github.io/wickery/`. That's the link for your cards.

> Tip: the repo name becomes part of the link, so pick something you like.

## 2. Add photos

* **Products:** open the `images/products` folder on GitHub, click **Add file → Upload files**, and
  drop in `day-01.jpg` … `day-24.jpg`. Names must match **exactly**, including lowercase `.jpg`.
* **Hero image:** upload `hero.jpg` into the `images` folder. Wide landscape photos work best.
* Any product without a photo shows a woven placeholder, so you can add photos gradually.
* **Any filename works**, as long as the `images` line for that product in `js/content.js` matches it.
  Day 1 uses `wicker-comforter.jpg`, `wicker-comforter-2.jpg` and `wicker-comforter-3.jpg`.
* **Galleries:** list two or more photos for a product and its page gets arrows, thumbnails and
  swipe-on-phone automatically. The first photo listed is the one shown in the catalog grid.
* Keep photos around 1800 px on the long side (roughly 300–800 KB) so the site loads quickly on phones.
  Images straight off a phone are often 3+ MB.

## 3. Edit the words

Open `js/content.js` on GitHub, click the ✏️ pencil icon, make your changes, then click
**Commit changes**. Everything is there: the holiday letter, signature, footer, button
messages, and all 24 products (name, price, tagline, description, bullet details).

Keep the quotation marks and commas around each value. If the page goes blank after an edit,
a missing quote or comma is almost always the cause.

## 4. The daily reveal (advent mode)

In `js/config.js`:

| Setting | What it does |
|---|---|
| `DATE_LOCK_ENABLED: false` | **(default)** All 24 products visible. Use while testing. |
| `DATE_LOCK_ENABLED: true` | Dec 1 shows Day 1, Dec 2 shows Days 1–2, … Dec 24 onward shows everything. Before Dec 1, no products appear and a "opens December 1" note is shown. Locked product pages can't be opened by typing the URL. |
| `PREVIEW_DATE: "2026-12-05"` | Test only: pretend it's that date. A yellow reminder box appears while this is set. **Set it back to `null` before sharing.** |
| `CATALOG_YEAR: 2026` | Which December the countdown uses. |

Days unlock at midnight in each visitor's own time zone.

## 5. Promo code

`PROMO_CODE` in `js/config.js` (default `GreenHaus`, not case-sensitive). Visitors enter it once
per device. The menu has an **Exit The Wickery** link at the bottom so you can test the entry page again.

**Be aware:** this is a fun gate, not real security. Anyone determined enough can read the code
in the page source, and a public GitHub repo is viewable by anyone who finds it. Don't put
anything private on the site, such as addresses or phone numbers.

## Test on your own computer first (optional)

Double-click `index.html` to open it in your browser. Everything works locally.

After you commit a change on GitHub, the live site updates in about a minute. If you don't see
the change, hard-refresh with Cmd+Shift+R (Mac) or Ctrl+F5 (Windows).
