/* PLAY NOW — the one way into the games from greenlifegame.com (Cody 2026-12-11).
   A "Play now" button in the top bar opens a pop-up with the four games. Each tile opens that game's own
   address, and has a Copy link button so a player can paste it into Phantom's browser (the in-wallet browser is
   where the game connects to the wallet best on a phone). Self-contained: drop
   <script src="play-now.js" defer></script> on any page with the site's <nav> and it adds itself. */
(() => {
  const GAMES = [
    { name: "Simple Farmer", url: "https://simplefarmer.greenlifegame.com", icon: "img/farmer-brand/simple-farmer-icon.png", when: "Launches Sat Dec 19 · 8pm ET", at: "2026-12-20T01:00:00Z", tag: "Easy · Farming · Breeding · Marketplace" },
    { name: "Mother Lode", url: "https://motherlode.greenlifegame.com", icon: "img/mother-lode-brand/mother-lode-icon.jpg", when: "Launches Sun Dec 20 · 8pm ET", at: "2026-12-21T01:00:00Z", tag: "Medium · Farming · Raiding · Marketplace" },
    { name: "GREEN LIFE 420 Edition", url: "https://test.greenlifegame.com"   /* → https://greenlife.greenlifegame.com once its sign-up site is up */, icon: "img/logo.png", when: "Launches Mon Dec 21 · 8pm ET", at: "2026-12-22T01:00:00Z", tag: "Hard · Farming · Breeding · Raiding · PvP · Avatars · Marketplace" },
    { name: "Dino Island", url: "https://dinoisland.greenlifegame.com", icon: "img/dino/dino-island-logo.png", when: "Launches Tue Dec 22 · 8pm ET", at: "2026-12-23T01:00:00Z", tag: "Medium · Collecting · Hatching · Breeding · 3D Battles · Marketplace" },
  ];
  const css = `
  .pn-btn{flex:none;margin-left:14px;padding:9px 16px;border-radius:999px;border:0;cursor:pointer;font:800 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0a0a0f;background:linear-gradient(115deg,#c86bff,#4da6ff,#52e300);box-shadow:0 0 18px rgba(82,227,0,.25)}
  .pn-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}
  @media(max-width:760px){.pn-btn{margin-left:auto}}
  /* phones: the wordmark + Play now + two icons were wider than the screen, which zoomed the whole page out (Cody 2026-12-11) */
  @media(max-width:560px){nav .nav-logo .wm,nav .nav-logo span{display:none}.pn-btn{padding:8px 13px;font-size:12.5px;margin-left:auto}.nav-in{gap:10px}.nav-social{margin-left:0}}
  .pn-back{position:fixed;inset:0;z-index:1000;background:rgba(4,4,8,.78);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}
  .pn-back.on{display:flex}
  .pn-box{width:100%;max-width:720px;max-height:calc(100vh - 32px);overflow:auto;background:#101016;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:20px;color:#eef0f5;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .pn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
  .pn-head h2{margin:0;font:900 22px/1.1 "Arial Black","Archivo Black",system-ui,sans-serif;letter-spacing:.5px}
  .pn-x{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:transparent;color:#eef0f5;font-size:18px;cursor:pointer}
  .pn-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  @media(max-width:520px){.pn-grid{grid-template-columns:1fr}}
  .pn-tile{border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:14px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:10px}
  .pn-top{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}
  .pn-top img{width:56px;height:56px;border-radius:14px;object-fit:contain;background:#0a0a0f;flex:none}
  .pn-name{font-weight:900;font-size:15px}
  .pn-sub{font-size:12px;color:#9a9aa8;margin-top:2px}
  .pn-when{font-size:11.5px;font-weight:800;color:#52e300;margin-top:3px}
  .pn-row{display:flex;gap:8px}
  .pn-open,.pn-copy{flex:1;padding:9px 10px;border-radius:999px;font-weight:800;font-size:12.5px;cursor:pointer;text-align:center;text-decoration:none}
  .pn-open{border:0;color:#0a0a0f;background:#52e300}
  .pn-copy{border:1px solid rgba(255,255,255,.18);background:transparent;color:#eef0f5}
  .pn-copy.done{border-color:#52e300;color:#52e300}
  .pn-cd{font-size:12px;font-weight:800;color:#eef0f5;margin-top:2px;font-variant-numeric:tabular-nums;white-space:nowrap}
  [data-launch]{font-variant-numeric:tabular-nums}
  [data-launch].live{color:#52e300}
  .pn-foot{margin-top:14px;font-size:12px;color:#9a9aa8;line-height:1.5}`;
  function init() {
    const nav = document.querySelector("nav .nav-in") || document.querySelector("nav");
    if (!nav || document.querySelector(".pn-btn")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const btn = document.createElement("button"); btn.className = "pn-btn"; btn.type = "button"; btn.textContent = "▶ Play now";
    const social = nav.querySelector(".nav-social"); social ? nav.insertBefore(btn, social) : nav.appendChild(btn);
    const back = document.createElement("div"); back.className = "pn-back"; back.setAttribute("role", "dialog"); back.setAttribute("aria-modal", "true"); back.setAttribute("aria-label", "Pick a game");
    back.innerHTML = `<div class="pn-box"><div class="pn-head"><h2>Pick a game</h2><button class="pn-x" type="button" aria-label="Close">✕</button></div>
      <div class="pn-grid">${GAMES.map((g, i) => `<div class="pn-tile">
        <a class="pn-top" href="${g.url}" target="_blank" rel="noopener"><img src="${g.icon}" alt="${g.name}"><div><div class="pn-name">${g.name}</div><div class="pn-sub">${g.tag}</div><div class="pn-when">${g.when}</div><div class="pn-cd" data-launch="${g.at}">&nbsp;</div></div></a>
        <div class="pn-row"><a class="pn-open" href="${g.url}" target="_blank" rel="noopener">Open</a><button class="pn-copy" type="button" data-i="${i}">Copy link</button></div></div>`).join("")}</div>
      <div class="pn-foot">On a phone, the smoothest way in is your wallet's own browser: tap <b>Copy link</b>, open Phantom, tap the browser tab and paste it. By playing you agree to our <a href="terms.html" style="color:#52e300">Terms &amp; Conditions</a>.</div></div>`;
    document.body.appendChild(back);
    const open = () => { back.classList.add("on"); back.querySelector(".pn-x").focus(); };
    const close = () => { back.classList.remove("on"); btn.focus(); };
    btn.addEventListener("click", open);
    back.addEventListener("click", (e) => { if (e.target === back || e.target.closest(".pn-x")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && back.classList.contains("on")) close(); });
    back.querySelectorAll(".pn-copy").forEach((b) => b.addEventListener("click", async () => {
      const url = GAMES[Number(b.dataset.i)].url;
      try { await navigator.clipboard.writeText(url); } catch { const t = document.createElement("textarea"); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch { /* shown below */ } t.remove(); }
      b.textContent = "✓ Copied"; b.classList.add("done"); setTimeout(() => { b.textContent = "Copy link"; b.classList.remove("done"); }, 1800);
    }));
    if (location.hash === "#play") open();
  }
  // LAUNCH COUNTDOWN (Cody 2026-12-11): ONE ticker for every element with data-launch="<ISO time>" on the page —
  // the pop-up tiles, the hub pills on index.html and the date boxes on the game pages all read from here.
  const pad = (n) => String(n).padStart(2, "0");
  function cdText(at, now) {
    const ms = Date.parse(at) - now;
    if (!(ms > 0)) return null;
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
    return "Opens in " + (d ? d + "d " : "") + pad(h) + "h " + pad(m) + "m " + pad(s % 60) + "s";
  }
  function tick() {
    const now = Date.now();
    document.querySelectorAll("[data-launch]").forEach((el) => {
      const t = cdText(el.dataset.launch, now);
      const txt = t || "Live now";
      if (el.textContent !== txt) el.textContent = txt;
      el.classList.toggle("live", !t);
    });
  }
  window.GLGCountdown = { tick, cdText };
  function start() { init(); tick(); setInterval(tick, 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
