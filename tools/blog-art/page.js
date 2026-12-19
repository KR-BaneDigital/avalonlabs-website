// Builds one picture from the address:
//   ?motif=tag&mode=cover            the wide cover, no words
//   ?motif=tag&mode=share&title=...&topic=...   the share picture, with the title
// Optional: &seed=123 (redraws the same idea differently), &variant=card, and &small=1 (the
// smaller title size, for a title that would otherwise crowd the drawing)
(async function () {
  const q = new URLSearchParams(location.search);
  const motif = q.get("motif") || "path";
  const mode = q.get("mode") || "cover";
  const variant = q.get("variant") || "";
  const seed = Number(q.get("seed")) || 0;
  const stage = document.getElementById("stage");
  const canvas = document.createElement("canvas");
  if (mode === "cover") {
    canvas.width = 2000;
    canvas.height = 1125;
    stage.style.width = "2000px";
    stage.style.height = "1125px";
    stage.appendChild(canvas);
    window.drawArt(canvas, motif, { seed, variant });
  } else {
    canvas.width = 1200;
    canvas.height = 630;
    stage.style.width = "1200px";
    stage.style.height = "630px";
    stage.appendChild(canvas);
    // placed so the bright point sits to the right of the words
    const place = {
      answer: { dx: 128, dy: 20, scale: 0.56, weight: 1.45 },
      gate: { dx: 52, dy: 85, scale: 0.6, weight: 1.4 },
      grid: { dx: 309, dy: 70, scale: 0.52, weight: 1.5 },
      hops: { dx: 183, dy: 49, scale: 0.52, weight: 1.5 },
      page: { dx: 275, dy: -2, scale: 0.5, weight: 1.5 },
      // words: how wide the title may run, where the drawing starts further left than usual
      "page:card": { dx: 204, dy: 21, scale: 0.52, weight: 1.5, words: 600 },
      path: { dx: -258, dy: 5, scale: 0.74, weight: 1.2 },
      pin: { dx: 262, dy: 95, scale: 0.56, weight: 1.45 },
      source: { dx: 8, dy: 32, scale: 0.62, weight: 1.35 },
      "source:few": { dx: 8, dy: 60, scale: 0.62, weight: 1.35 },
      tag: { dx: 220, dy: 99, scale: 0.5, weight: 1.55 },
    };
    const spot = place[variant ? motif + ":" + variant : motif] || place[motif];
    window.drawArt(canvas, motif, Object.assign({ seed, share: true, variant }, spot));
    const shade = document.createElement("div");
    shade.className = "shade";
    stage.appendChild(shade);
    const txt = document.createElement("div");
    txt.className = "txt";
    const topic = document.createElement("p");
    topic.className = "topic";
    topic.textContent = q.get("topic") || "";
    const h1 = document.createElement("h1");
    // a word with a hyphen stays on one line, so a title never breaks as "closed-" / "hours"
    (q.get("title") || "").split(" ").forEach(function (word, i) {
      if (i) {
        h1.appendChild(document.createTextNode(" "));
      }
      if (word.indexOf("-") > 0) {
        const whole = document.createElement("span");
        whole.style.whiteSpace = "nowrap";
        whole.textContent = word;
        h1.appendChild(whole);
      } else {
        h1.appendChild(document.createTextNode(word));
      }
    });
    if ((q.get("title") || "").length > 52 || q.get("small")) {
      h1.className = "long";
    }
    if (spot && spot.words) {
      txt.style.width = spot.words + "px";
    }
    txt.appendChild(topic);
    txt.appendChild(h1);
    stage.appendChild(txt);
    const logo = document.createElement("img");
    logo.className = "logo";
    logo.src = "/brand/avalon-nexus-logo.svg";
    logo.alt = "";
    stage.appendChild(logo);
    const site = document.createElement("p");
    site.className = "site";
    site.textContent = "avalonlabs.ai/blog";
    stage.appendChild(site);
    await logo.decode().catch(function () {});
  }
  await document.fonts.ready;
  window.artDone = true;
})();
