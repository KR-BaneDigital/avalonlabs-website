// Draws the blog pictures listed in posts.json into public/blog-media/.
//
//   node tools/blog-art/render.js            draws every picture that is missing
//   node tools/blog-art/render.js <slug>     draws that article's two pictures again
//   node tools/blog-art/render.js <slug> <folder>   the same, into another folder (for a look first)
//
// Needs Playwright with Chromium on this machine. It is not one of the site's dependencies:
// where it is installed elsewhere, point NODE_PATH at it.
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const SITE = path.resolve(__dirname, "..", "..");
const ONLY = process.argv[2] || "";
const OUT = path.resolve(process.argv[3] || path.join(SITE, "public", "blog-media"));
const POSTS = JSON.parse(fs.readFileSync(path.join(__dirname, "posts.json"), "utf8"));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

(async () => {
  if (ONLY && !POSTS.some((post) => post.slug === ONLY)) {
    console.error("No article with that address in posts.json:", ONLY);
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ deviceScaleFactor: 1, viewport: { height: 1125, width: 2000 } });
  // the page is served from these files and the site's own fonts and logo: nothing from outside
  await context.route("http://art.local/**", (route) => {
    const name = new URL(route.request().url()).pathname;
    let file = path.join(__dirname, name);
    if (name.startsWith("/fonts/") || name.startsWith("/brand/")) {
      file = path.join(SITE, "public", name);
    }
    if (!fs.existsSync(file)) {
      return route.fulfill({ body: "missing", status: 404 });
    }
    return route.fulfill({ body: fs.readFileSync(file), contentType: TYPES[path.extname(file)] || "application/octet-stream" });
  });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && console.log("console error:", m.text()));
  page.on("pageerror", (e) => console.log("page error:", e.message));
  let drawn = 0;
  for (const post of POSTS) {
    if (ONLY && post.slug !== ONLY) {
      continue;
    }
    for (const mode of ["cover", "share"]) {
      const file = path.join(OUT, post.slug + "-" + mode + ".jpg");
      if (!ONLY && fs.existsSync(file)) {
        continue;
      }
      const q = new URLSearchParams({ mode, motif: post.motif, title: post.title, topic: post.topic });
      if (post.seed) {
        q.set("seed", String(post.seed));
      }
      if (post.variant) {
        q.set("variant", post.variant);
      }
      if (post.smallTitle) {
        q.set("small", "1");
      }
      await page.goto("http://art.local/art.html?" + q.toString());
      await page.waitForFunction("window.artDone === true", null, { timeout: 60000 });
      await page.locator("#stage").screenshot({ path: file, quality: 90, type: "jpeg" });
      console.log(file, fs.statSync(file).size);
      drawn += 1;
    }
  }
  console.log(drawn ? drawn + " pictures drawn." : "Nothing to draw: every picture is already there.");
  await browser.close();
})();
