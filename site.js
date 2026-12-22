// Shared by every page (English and Arabic): photo helper, categories, language switcher,
// floating WhatsApp button, phone menu, footer.
(() => {
  // WhatsApp number in international format without + or spaces, e.g. "201001234567".
  const WHATSAPP = "201000955992";  // IKDU business number (switched 2026-11-06 from Amr's personal number); change here + hard-coded copy in 404.html
  // The chat opens with a short message already typed, naming the page the visitor came from (Amr, 2026-12-22). They can change it before sending.
  const waPage = (location.pathname.split("/").pop() || "hero.html").replace(/\.html$/, "");
  const waProject = { "l-villa": "L-Villa", "l-villa-2": "L-Villa II", "m-villa": "M-Villa", "polysh": "Polysh", "s-roof": "S-Roof", "sane": "Sane" }[waPage];
  const waText = document.documentElement.lang === "ar"
    ? (waProject ? `مرحبًا إكدو، شاهدت مشروع ${waProject} على موقعكم وأود الاستفسار عن مشروع.`
      : waPage === "furniture" ? "مرحبًا إكدو، شاهدت صفحة الأثاث على موقعكم وأود الاستفسار عن قطعة على المقاس."
      : waPage === "designers" ? "مرحبًا إكدو، أعمل في مجال التصميم ولدي مشروع للتنفيذ."
      : "مرحبًا إكدو، زرت موقعكم وأود الاستفسار عن مشروع.")
    : (waProject ? `Hello IKDU, I saw ${waProject} on your website and I'd like to ask about a project.`
      : waPage === "furniture" ? "Hello IKDU, I saw the furniture on your website and I'd like to ask about a made-to-measure piece."
      : waPage === "designers" ? "Hello IKDU, I'm a designer and I have a project to build."
      : "Hello IKDU, I visited your website and I'd like to ask about a project.");
  const waLink = WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText).replace(/'/g, "%27")}` : "#whatsapp";
  const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>`;
  window.IKDU_WA = waLink;

  // Language: Arabic pages live in /ar/ with <html lang="ar" dir="rtl">. Same file names in both folders.
  const AR = document.documentElement.lang === "ar";
  window.IKDU_AR = AR;
  const A = AR ? "../assets" : "assets";          // assets folder, seen from this page
  window.IKDU_ASSETS = A;
  const T = AR
    ? { cr: "من التصميم إلى التنفيذ", furn: "أثاث", projects: "المشاريع", services: "خدماتنا", about: "من نحن وخدماتنا", connect: "تواصل معنا", menu: "القائمة", close: "إغلاق",
        waFloat: "واتساب", waFloatLabel: "تواصل معنا عبر واتساب", waUs: "راسلنا عبر واتساب", place: "الجيزة، مصر",
        villa: "فيلات", apartments: "شقق", commercial: "تجاري", other: "EN", otherLabel: "English",
        ig: "إنستجرام", li: "لينكدإن", fb: "فيسبوك" }
    : { cr: "Concept → Reality", furn: "Furniture", projects: "Projects", services: "Services", about: "About &amp; Services", connect: "Contact us", menu: "Menu", close: "Close",
        waFloat: "WhatsApp", waFloatLabel: "Chat on WhatsApp", waUs: "WhatsApp us", place: "Giza, Egypt",
        villa: "Villas", apartments: "Apartments", commercial: "Commercial", other: "عربي", otherLabel: "العربية",
        ig: "Instagram", li: "LinkedIn", fb: "Facebook" };
  window.IKDU_T = T;

  // Which sizes each photo has. PIC_MAX = widest version when it isn't 1600 px; PIC_TALL = photos with tall phone crops.
  // PHOTO-SIZES:START (written by tools/optimize_images.py; don't edit by hand)
  const PIC_MAX = {"connect/mirror-ceiling":765,"connect/polysh-chain-curtain":1350,"connect/polysh-fluted-corner":1350,"connect/polysh-fluted-texture":1350,"connect/polysh-fluted-wall":1350,"connect/polysh-fluted-wall-2":1350,"connect/polysh-terracotta-lattice":1350,"connect/sodic-roof-1034":1800,"connect/sodic-roof-1035":1800,"connect/sodic-roof-1036":1800,"connect/sodic-roof-1037":1800,"connect/sodic-roof-1038":1800,"connect/sodic-roof-1039":1800,"furniture/bed-floating-lit":2400,"furniture/bed-floating-night":2400,"furniture/wardrobe-mirror":1420,"l-villa-2/DSC01939":2400,"l-villa-2/DSC02032":2400,"l-villa-2/DSC02035":2400,"l-villa-2/DSC02036":2400,"l-villa-2/DSC04637":2400,"l-villa-2/DSC04696":2400,"l-villa-2/DSC04746":2400,"l-villa-2/DSC04766":2400,"l-villa-2/DSC04906":2400,"l-villa-2/DSC04971":2400,"l-villa-2/DSC05012--1":3200,"l-villa-2/DSC05184--1":2400,"l-villa-2/DSC05239--1":2400,"l-villa/20230329_105616":2400,"l-villa/20230329_105857":2400,"l-villa/20230329_110213":2400,"l-villa/20230329_110331":2400,"l-villa/20230329_110336":2400,"l-villa/20230329_110340":2400,"l-villa/20230329_113638":2400,"l-villa/20230820_160406":2400,"l-villa/20230820_160457":2400,"l-villa/20230820_162038":2400,"l-villa/99":960,"l-villa/DSC01915":2400,"l-villa/DSC01920":2400,"l-villa/DSC01936":2400,"l-villa/DSC01948":2400,"l-villa/DSC01954":2400,"l-villa/DSC01957":2400,"l-villa/DSC01961":2400,"l-villa/DSC01964":2400,"l-villa/DSC01968":2400,"l-villa/DSC01972":2400,"l-villa/DSC01980":2400,"l-villa/DSC01988":2400,"l-villa/DSC02001":2400,"l-villa/DSC02011":3200,"l-villa/DSC02012":2400,"l-villa/DSC02015":2400,"l-villa/DSC02021":2400,"l-villa/DSC02028":2400,"l-villa/DSC05037--1":2400,"l-villa/DSC05057--1":2400,"l-villa/DSC05117--1":3200,"l-villa/IMG_3421":2400,"l-villa/WhatsApp_Image_2026-09-16_at_16.10.06":1280,"l-villa/render-k101-crop":1090,"l-villa/render-k102-crop":1380,"l-villa/render-k103-crop":1317,"l-villa/render-k104-crop":1090,"l-villa/render-k105-crop":750,"m-villa/20230827_214202":2400,"m-villa/20230917_135241":2400,"m-villa/20230917_135258":2400,"m-villa/20241015_132432":2400,"m-villa/DSC09366":3200,"m-villa/DSC09375":2400,"m-villa/DSC09456":2400,"m-villa/DSC09599":2400,"m-villa/DSC09617":2400,"m-villa/DSC09644":2400,"m-villa/DSC09722":2400,"polysh/20241104_193756":2400,"polysh/20241228_063515":2400,"polysh/20250211_020910":2400,"polysh/20250211_071805":2400,"polysh/20260510_215253":2400,"polysh/20260510_215700-straight":2400,"polysh/20260510_215911-alcove":1480,"polysh/20260510_215911-bed":2400,"polysh/20260510_223352":2400,"polysh/20260510_223628":2400,"polysh/DSC02597":2400,"polysh/DSC02600":2400,"polysh/DSC02608":3200,"polysh/DSC02619":2400,"polysh/DSC02619-tables":2400,"polysh/DSC02634":2400,"polysh/DSC02639":2400,"polysh/DSC02639-tables":2400,"polysh/DSC02645":2400,"polysh/DSC02645-tables":2400,"polysh/IMG-20250131-WA0002":2400,"polysh/IMG_0959":2400,"polysh/material-1829-h":2400,"polysh/render-p04":2400,"polysh/render-p06":2400,"polysh/render-p06-crop":2400,"polysh/render-p08":2400,"polysh/render-p09":2400,"polysh/render-p10":2400,"polysh/render-p11":2400,"polysh/render-p11-crop":2400,"polysh/render-p18":2400,"s-roof/DSC00057":2400,"s-roof/DSC09787":2400,"s-roof/DSC09930":3200,"s-roof/DSC09938":2400,"s-roof/DSC09947":2400,"s-roof/DSC09966":2400,"s-roof/IMG-20251218-WA0024":1280,"s-roof/IMG-20251218-WA0024-frame":565,"s-roof/IMG_1011":2400,"s-roof/IMG_1011-soft":2400,"s-roof/IMG_1016":2400,"s-roof/IMG_1016-soft":2400,"s-roof/IMG_1023":2400,"s-roof/IMG_1023-soft":2400,"s-roof/IMG_1041":2400,"s-roof/IMG_1041-soft":2400,"s-roof/render-1_10":1920,"s-roof/render-1_19":1920,"s-roof/render-1_28":1920,"s-roof/render-1_3":1920,"s-roof/render-table-closed":2400,"s-roof/render-table-open":2400,"sane/20250712_013724":2400,"sane/20250712_200146":2400,"sane/20250823-DSC04416-Edit":2400,"sane/8379CE78-E7CE-4747-A89E-ADBB7ABB8C41_1_201_a":3200,"sane/B683608E-4465-4A96-A7F7-BF87F5D8CE59_1_201_a":2400,"sane/C361BE98-8ECD-4E9E-B90A-B857DB3771C2_1_201_a":3200,"sane/almaza-lounge":1272,"sane/new-5":2400,"sane/new-7":2400,"sane/new-9":2400,"sane/sane-kitchen":2400};
  const PIC_TALL = ["l-villa-2/DSC05012--1","l-villa/DSC02011","l-villa/DSC05117--1","m-villa/DSC09366","polysh/DSC02608","s-roof/DSC09930","sane/8379CE78-E7CE-4747-A89E-ADBB7ABB8C41_1_201_a","sane/C361BE98-8ECD-4E9E-B90A-B857DB3771C2_1_201_a"];
  // PHOTO-SIZES:END
  // Responsive photo: <picture> with WebP in up to 5 widths + a JPG fallback (made by tools/optimize_images.py).
  // The browser picks the smallest file that is sharp enough for the screen, so phones never download the big ones.
  // key = "<folder>/<file>.jpg" (folder = project or "connect"). o = { sizes, cls, id, alt, eager, tall, max }
  // tall: full-screen photos (home slideshow, project covers); upright phones get the tall 2:3 crop instead of a
  // wide photo stretched to the screen height (which looked soft).
  window.ikduPic = (key, o = {}) => {
    const [folder, file] = key.split("/"), name = file.replace(/\.[a-z]+$/i, ""), base = `${A}/web/${folder}/${name}`;
    const alt = o.alt ?? (window.ikduAlt ? window.ikduAlt(key, "") : "");
    const max = Math.min(PIC_MAX[`${folder}/${name}`] || 1600, o.max || 9999), set = [];   // o.max: never offer a wider file than this (e.g. the darkened "Next project" strip)
    for (const w of [600, 1200, 1600, 2400, 3200]) { set.push(`${base}-${w}.webp ${Math.min(w, max)}w`); if (w >= max) break; }
    // upright phones can get a different, upright photo of the same thing (e.g. S-Roof: the pergola photo from the Instagram post, Amr 2026-11-28)
    const PHONE_ALT = { "s-roof/DSC09930": "s-roof/DSC09885" };
    const alt2 = o.tall && PHONE_ALT[`${folder}/${name}`];
    if (alt2) { const ab = `${A}/web/${alt2}`;
      var phoneSrc = `<source type="image/webp" media="(max-width:760px) and (orientation:portrait)" srcset="${ab}-600.webp 600w, ${ab}-1200.webp 1200w, ${ab}-1600.webp 1600w" sizes="100vw">`; }
    const tall = alt2 ? phoneSrc : o.tall && PIC_TALL.includes(`${folder}/${name}`)
      ? `<source type="image/webp" media="(max-width:760px) and (orientation:portrait)" srcset="${base}-p600.webp 600w, ${base}-p1200.webp 1200w" sizes="100vw">` : "";
    return `<picture>${tall}<source type="image/webp" srcset="${set.join(", ")}" sizes="${o.sizes || "100vw"}">` +
      `<img src="${base}-1200.jpg" alt="${alt.replace(/"/g, "&quot;")}" data-pic="${key}"${o.cls ? ` class="${o.cls}"` : ""}${o.id ? ` id="${o.id}"` : ""}` +
      (o.w && o.h ? ` width="${o.w}" height="${o.h}"` : "") +   // real size (photos.json): the browser reserves the space before the photo loads
      `${o.eager ? ` fetchpriority="high"` : ` loading="lazy"`} decoding="async"></picture>`;
  };
  window.ikduThumb = key => { const [folder, file] = key.split("/"); return `${A}/web/${folder}/${file.replace(/\.[a-z]+$/i, "")}-600.webp`; };

  // Building-type categories (Amanda's p28 icons, black only; "buildings" hidden until a building project exists)
  window.IKDU_CATS = {   // order = commercial, villas, apartments (Amr, 2026-09-29)
    commercial: { label: T.commercial, icon: `${A}/web/icons/icon-retail.png` },  // Amanda's "retail space" icon, closest match in her set
    villa:      { label: T.villa,      icon: `${A}/web/icons/icon-villa.png` },
    apartments: { label: T.apartments, icon: `${A}/web/icons/icon-apartments.png` }
  };
  window.IKDU_PROJECT_CAT = { "l-villa": "villa", "l-villa-2": "villa", "m-villa": "villa", "s-roof": "apartments", "polysh": "commercial", "sane": "commercial" };

  // Language switcher (عربي / EN): goes to the SAME page in the other language.
  // Only pages that exist in both languages get it; add a file name here when its twin is built.
  const TWINS = ["hero.html", "about.html", "connect.html", "transformation.html", "furniture.html", "designers.html",
                 "l-villa.html", "l-villa-2.html", "polysh.html", "s-roof.html", "sane.html", "m-villa.html"];
  const file = (location.pathname.split("/").pop() || "hero.html").replace(/^index\.html$/, "hero.html");   // live home = index.html (copy of hero.html)
  // Pages are pre-rendered at build time (make_site.py), so the menu, footer, WhatsApp button etc. may already be in the HTML.
  // Take those copies out first and build them again, so nothing appears twice and every button works.
  document.querySelectorAll(".lang-switch, .lang-quick, .nav-cr, .wa-float, .menu-btn, .menu-overlay, .site-footer").forEach(e => e.remove());
  document.querySelectorAll("header .nav-projects").forEach(w => { const a = w.querySelector("a"); w.replaceWith(a); });
  const twin = TWINS.includes(file) ? (AR ? `../${file}` : `ar/${file}`) : null;
  const twinLink = twin ? `<a class="lang-switch" href="${twin}${location.search}${location.hash}" hreflang="${AR ? "en" : "ar"}" lang="${AR ? "en" : "ar"}" aria-label="${T.otherLabel}">${T.other}</a>` : "";
  if (twin) document.querySelector("header nav.right")?.insertAdjacentHTML("beforeend", twinLink);
  // Phones / tablets (Amr, 2026-10-19: switching back from Arabic was hard): the other language sits in the header, opposite MENU
  if (twin) document.querySelector("header")?.insertAdjacentHTML("beforeend", twinLink.replace('class="lang-switch"', 'class="lang-quick"'));

  // "Projects" hover legend (desktop): category icons with labels, each opens the filtered projects view
  document.querySelectorAll("header nav a").forEach(a => {
    if (a.getAttribute("data-nav") !== "projects" && a.textContent.trim() !== T.projects) return;
    a.href = "hero.html#projects";
    const wrap = document.createElement("span"); wrap.className = "nav-projects";
    a.replaceWith(wrap); wrap.appendChild(a);
    wrap.insertAdjacentHTML("beforeend", `<span class="legend" role="menu">${Object.entries(window.IKDU_CATS).map(([k, c]) =>
      `<a role="menuitem" href="hero.html#cat-${k}"><span class="chip"><img src="${c.icon}" alt=""></span><span>${c.label}</span></a>`).join("")}</span>`);
    // after picking a category the menu closes (it used to stay open while the mouse/focus was still on it); it can open again once the mouse leaves
    wrap.querySelector(".legend").addEventListener("click", e => { if (e.target.closest("a")) { wrap.classList.add("closed"); document.activeElement?.blur(); } });
    wrap.addEventListener("mouseleave", () => wrap.classList.remove("closed"));
  });
  // "Concept → Reality" tab (Amr, 2026-09-29): next to Projects in the header; highlighted on its own page
  document.querySelector("header nav:not(.right)")?.insertAdjacentHTML("beforeend",
    `<a class="nav-cr${file === "transformation.html" ? " on" : ""}" href="transformation.html">${T.cr}</a>`);
  document.querySelectorAll("[data-wa]").forEach(a => a.href = waLink);

  // Floating button
  document.body.insertAdjacentHTML("beforeend",
    `<a class="wa-float" href="${waLink}" aria-label="${T.waFloatLabel}">${WA_ICON}<span>${T.waFloat}</span></a>`);
  // Home page on phones: at the very top the button sits on the photo, so it doesn't cover the tagline under it (Amr, 2026-12-22)
  if (file === "hero.html") {
    const wa = document.querySelector(".wa-float"), lift = () => wa.classList.toggle("lift", scrollY < 40);
    lift(); addEventListener("scroll", lift, { passive: true });
  }

  // Phone menu ("is-open", not "open": the About page already uses .open for its opening photo)
  const header = document.querySelector("header");
  if (header) {
    header.querySelector(".menu-btn")?.remove();
    header.insertAdjacentHTML("beforeend", `<button class="menu-btn" aria-label="${T.menu}">${T.menu}</button>`);
    // Editorial list (Amr, option A, 2026-09-29): header-like top bar (emblem centred, Close where MENU was), numbered links with
    // camel lines like "How we work", then language switch, WhatsApp and email at the bottom
    const links = [["hero.html", T.projects], ["transformation.html", T.cr], ["furniture.html", T.furn], ["about.html", T.about], ["connect.html", T.connect]];   // Furniture: phone menu + footer only, not the laptop header (Amr, option A, 2026-12-07)
    document.body.insertAdjacentHTML("beforeend", `<nav class="menu-overlay" aria-label="${T.menu}">
      <div class="mo-top"><a class="mo-logo" href="hero.html"><img src="${A}/web/brand/emblem-brick.png" alt="${AR ? "إكدو" : "IKDU"}"></a><button class="close">${T.close}</button></div>
      <ol class="mo-links">${links.map(([h, t], n) => `<li><a href="${h}"${h === file ? ' class="on"' : ""}><span class="n">0${n + 1}</span>${t}</a></li>`).join("")}</ol>
      <div class="mo-foot">${twinLink}<a class="wa" href="${waLink}">${T.waUs}</a><a class="mail" href="mailto:hello@ikdu.build" dir="ltr">hello@ikdu.build</a></div></nav>`);
    const ov = document.querySelector(".menu-overlay");
    header.querySelector(".menu-btn").onclick = () => ov.classList.add("is-open");
    ov.querySelector(".close").onclick = () => ov.classList.remove("is-open");
    // Scrolling closes the menu (Amr, 2026-09-29): a swipe/wheel on the menu when it fits the screen, or the page moving behind it.
    // On a short (sideways) screen the menu itself scrolls, so only the page moving closes it there.
    const shut = () => ov.classList.remove("is-open");
    const fits = () => ov.scrollHeight <= ov.clientHeight + 1;
    let y0 = null;
    ov.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
    ov.addEventListener("touchmove", e => { if (y0 !== null && fits() && Math.abs(e.touches[0].clientY - y0) > 30) { shut(); y0 = null; } }, { passive: true });
    ov.addEventListener("wheel", () => { if (fits()) shut(); }, { passive: true });
    addEventListener("scroll", () => { if (ov.classList.contains("is-open")) shut(); }, { passive: true });
  }

  // Footer. Social + email: text on laptops, icons on phones (Amr, 2026-09-29); plain line icons in the text colour
  const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SOCIAL = [
    ["https://www.instagram.com/ikdu.build/", T.ig, svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>')],
    ["https://www.linkedin.com/company/ikdu/", T.li, svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.3v.01M12 17v-6.5M12 13.2c0-1.6 1.1-2.7 2.5-2.7s2.5 1 2.5 2.7V17"/>')],
    ["https://www.facebook.com/ikdu.build/", T.fb, svg('<path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.6l.4-3.5h-3V9a1 1 0 0 1 1-1z"/>')],
    ["mailto:hello@ikdu.build", "hello@ikdu.build", svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'), true],
  ];
  document.body.insertAdjacentHTML("beforeend", `<footer class="site-footer">
    <img src="${A}/web/brand/bilingual-handdrawn.png" alt="IKDU إكدو">
    <div class="mid"><div class="links"><a href="hero.html">${T.projects}</a><a href="transformation.html">${T.cr}</a><a href="furniture.html">${T.furn}</a><a href="designers.html">${AR ? "للمصممين" : "For designers"}</a><a href="about.html">${T.about}</a><a href="connect.html">${T.connect}</a></div>
    <div class="social">${SOCIAL.map(([h, label, ico, ltr]) => `<a href="${h}" aria-label="${label}"${ltr ? ' dir="ltr"' : ""}>${ico}<span>${label}</span></a>`).join("")}</div></div>
    <small>${T.place}</small></footer>`);

  // Arrows (2026-10-25): none of the brand fonts has → or ←, so browsers drew them in a fallback font.
  // Each arrow character is wrapped and drawn as a thin line arrow in the text colour; the character stays for copy/screen readers.
  const arw = d => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")`;
  if (!document.getElementById("arw-css")) document.head.insertAdjacentHTML("beforeend", `<style id="arw-css">
    .arw { display:inline-block; width:1em; height:1em; vertical-align:-.16em; background-color:currentColor; overflow:hidden; text-indent:3em; white-space:nowrap; line-height:1;
           -webkit-mask:var(--m) center/contain no-repeat; mask:var(--m) center/contain no-repeat; }
    .arw-r { --m:${arw("M4 12h16M14 6l6 6-6 6")}; }  .arw-l { --m:${arw("M20 12H4M10 6l-6 6 6 6")}; }</style>`);
  const wrapArrows = root => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      /[→←]/.test(n.nodeValue) && !n.parentElement.closest(".arw, script, style, title, textarea") ? 1 : 2 });
    const hits = []; while (walk.nextNode()) hits.push(walk.currentNode);
    hits.forEach(n => {
      const f = document.createDocumentFragment();
      n.nodeValue.split(/([→←])/).forEach(p => {
        if (p === "→" || p === "←") { const s = document.createElement("span"); s.className = "arw " + (p === "→" ? "arw-r" : "arw-l"); s.textContent = p; f.appendChild(s); }
        else if (p) f.appendChild(document.createTextNode(p));
      });
      n.replaceWith(f);
    });
  };
  wrapArrows(document.body);
  // Visit counter without cookies: Umami (free plan). Amr, 2026-12-22: he wants visitors, pages AND time on each page; GoatCounter can't measure time.
  // Account: Umami Cloud, EU region (22 Dec 2026). The id is public, not a secret. Only runs on the live site, never in previews or builds.
  const COUNTER = { src: "https://cloud.umami.is/script.js", id: "943e544f-4ff7-4456-9dcd-1f247e1a462f" };
  if (COUNTER.id && location.hostname === "ikdu.build") {
    const s = document.createElement("script"); s.defer = true; s.src = COUNTER.src; s.dataset.websiteId = COUNTER.id; document.head.appendChild(s);
    // Time on this page: seconds it was on screen until the visitor left it or switched away, sent once. Shows under Events > Properties, one line per page.
    const name = (waProject || { hero: "Home", index: "Home", about: "About", connect: "Contact", furniture: "Furniture", designers: "For designers", transformation: "Concept to Reality" }[waPage] || waPage) + (AR ? " (Arabic)" : "");
    let from = document.visibilityState === "visible" ? performance.now() : null;
    const leave = () => {
      if (from === null || !window.umami) return;
      const sec = (performance.now() - from) / 1000; from = null; removeEventListener("pagehide", leave); done = true;
      window.umami.track("Time on page", { [name]: sec < 10 ? "1. under 10 s" : sec < 30 ? "2. 10 to 30 s" : sec < 60 ? "3. 30 to 60 s" : sec < 180 ? "4. 1 to 3 min" : "5. over 3 min" });
    };
    let done = false;
    addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") leave(); else if (!done && from === null) from = performance.now(); });
  }
  // hero.js / project.js / transformation.js add text later: wrap arrows in whatever they add
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 1 && !n.classList.contains("arw")) wrapArrows(n);
    else if (n.nodeType === 3 && n.parentElement) wrapArrows(n.parentElement);
  }))).observe(document.body, { childList: true, subtree: true });

})();
