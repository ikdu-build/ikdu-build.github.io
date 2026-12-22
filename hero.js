// Home page script, shared by hero.html (English) and ar/hero.html (Arabic). Text comes from H below.
const H = window.IKDU_AR ? {
  info: { "polysh": ["Polysh", "سبا أظافر · تشطيب وتجهيز كامل · أركان، الشيخ زايد"], "s-roof": ["S-Roof", "سطح · تصميم وتنفيذ · ذا كورتياردز، سوديك، الشيخ زايد"],
          "m-villa": ["M-Villa", "فيلا · تصميم وتنفيذ · ماونتن فيو، القاهرة الجديدة"], "l-villa": ["L-Villa", "فيلا · تصميم وتنفيذ · ليجندا، الشيخ زايد"], "l-villa-2": ["L-Villa II", "فيلا · تصميم وتنفيذ · ليجندا، الشيخ زايد"], "sane": ["Sane", "مساحة فنية للأطفال · مصيف وألماظة، الساحل الشمالي"] },
  by: " من إكدو", jump: "روح لقسم", all: "جميع المشاريع", jumpNav: "فئات المشاريع", count: n => n === 1 ? "مشروع واحد" : `${n} مشاريع`,
  nextQ: "مشروعك التالي؟", talk: "تحدّث معنا &larr;", ours: "مشاريعنا", oursSub: "اضغط على أي مشروع لمشاهدته.", what: "ما نقدّمه", svc: [["تصميم وتنفيذ", "services"], ["أنت تصمّم، ونحن ننفّذ", "designers"], ["أثاث", "services"]], more: "من نحن وخدماتنا &larr;", down: "مشاريعنا",
  view: "شاهد المشروع &larr;", cr: { h: "من التصميم إلى التنفيذ", p: "تصميمات ثلاثية الأبعاد بجانب الأماكن التي سلّمناها.", btn: "شاهدها جنبًا إلى جنب &larr;", r: "تصميم ثلاثي الأبعاد", d: "تم التنفيذ" }, fu: { h: "أثاث على المقاس", p: "مطابخ، غرف ملابس، دواليب، سراير وقطع لغرف المعيشة.", btn: "شاهد الأثاث &larr;" }, tagline: "تصميمات ومقاولات وتشطيبات بنظام تسليم المفتاح في جميع أنحاء مصر."
} : {
  info: { "polysh": ["Polysh", "Nail spa · Full fit-out · Arkan, Sheikh Zayed"], "s-roof": ["S-Roof", "Rooftop · Design + build · The Courtyards, Sodic, Sheikh Zayed"],
          "m-villa": ["M-Villa", "Villa · Design + build · Mountain View, New Cairo"], "l-villa": ["L-Villa", "Villa · Design + build · Legenda, Sheikh Zayed"], "l-villa-2": ["L-Villa II", "Villa · Design + build · Legenda, Sheikh Zayed"], "sane": ["Sane", "Kids' art space · Masyaf & Almaza, North Coast"] },
  by: " by IKDU", jump: "go to", all: "All projects", jumpNav: "Project categories", count: n => n === 1 ? "1 project" : `${n} projects`,
  nextQ: "Your project next?", talk: "Talk to us &rarr;", ours: "Our projects", oursSub: "Tap any project to see it.", what: "What we do", svc: [["Design + Build", "services"], ["You design, we build", "designers"], ["Furniture", "services"]], more: "About &amp; Services &rarr;", down: "Our projects",
  view: "View project &rarr;", cr: { h: "From 3D concept to reality", p: "3D designs next to the finished spaces we delivered.", btn: "See them side by side &rarr;", r: "3D concept", d: "Delivered" }, fu: { h: "Furniture, made to measure", p: "Kitchens, dressing rooms, wardrobes, beds and living-room pieces.", btn: "See the furniture &rarr;" }, tagline: "Design, contracting & turnkey fit-out across Egypt."
};
  // Home layout (Amr, 2026-10-19, option A): visitors got stuck on the full-screen first project, "Projects" showed the same
  // page again and most missed Concept -> Reality. Now: 1) a shorter opening slideshow cycling through every project (caption +
  // "View project" follow the photo; the next section peeks in), 2) "Our projects" card grid with category filters (the target of
  // the Projects menu item), 3) Concept -> Reality, 4) "What we do" (the intro text + links to the services), 5) contact.
  (() => {
    const picks = window.IKDU_PICKS;
    if (!picks) return;
    const INFO = H.info;
    const main = document.querySelector("main"); main.innerHTML = "";
    const GROUPS = ["commercial", "villa", "apartments"];   // commercial first: IKDU's main target (Amr, 2026-09-29)
    const shown = picks.order.filter(p => picks.home[p]?.length);
    window.IKDU_ORDER = { seq: shown, groups: GROUPS };
    // 1) opening slideshow: the first picked photo of each project, newest first
    main.insertAdjacentHTML("beforeend", `<section class="project showreel" id="top">
      <a class="hit" href="${shown[0]}.html" tabindex="-1" aria-hidden="true"></a>
      ${shown.map((p, pi) => { const k = p + "/" + picks.home[p][0], alt = ikduAlt(k, (INFO[p] || [p])[0] + H.by);
        // only the first two photos are in the page at the start; fillSlide() adds each later one while the photo before it is showing
        return `<div class="slide" data-p="${p}" data-key="${k}" data-alt="${alt.replace(/"/g, "&quot;")}">${pi < 2 ? ikduPic(k, { alt, eager: pi === 0, tall: true }) : ""}</div>`; }).join("")}
      <div class="caption"><div class="name"><a class="cat" href="#projects"><span class="chip"><img src="" alt=""></span></a><h2></h2></div><p></p><a class="view" href="#">${H.view}</a></div>
      <div class="dots" aria-hidden="true"></div>
      <a class="down" href="#projects" aria-label="${H.down}"><span></span></a></section>`);
    // First screen: the first two photos start downloading now. The rest used to as well (they were ~90 KB each); with the
    // sharper photos that made the first open 2 MB on a phone and 4 MB on a retina laptop, so they now arrive one by one (2026-11-17).
    main.querySelectorAll(".showreel img").forEach(im => { if (im.loading === "lazy") im.loading = "eager"; });
    // 2) project cards (second picked photo, so the grid doesn't repeat the slideshow)
    const CARD = { "sane": "new.jpg", "l-villa": "DSC05117--1.jpg", "s-roof": "DSC09885.jpg" };   // L-Villa = street front, S-Roof = the Instagram pergola photo (Amr, 2026-11-28)   // card photo overrides: Sane = shelving wall, no children's faces
    // the tagline opens this section as the page's main heading (Amr, 2026-11-28: off the photo, not in the header)
    main.insertAdjacentHTML("beforeend", `<section class="pgrid" id="projects"><h1 class="statement">${H.tagline}</h1>
      <div class="pg-head"><h2>${H.ours}</h2></div>
      <nav class="filters" aria-label="${H.jumpNav}"><a href="#projects" data-all class="all on">${H.all}</a>${
        GROUPS.filter(k => window.IKDU_CATS[k] && shown.some(p => window.IKDU_PROJECT_CAT[p] === k)).map(k => { const c = window.IKDU_CATS[k];
          return `<a href="#cat-${k}" data-cat="${k}"><span class="chip"><img src="${c.icon}" alt=""></span>${c.label}</a>`; }).join("")}</nav>
      <div class="cards">${shown.map(p => { const [name, sub] = INFO[p] || [p, ""], cat = window.IKDU_PROJECT_CAT[p], c = window.IKDU_CATS[cat], f = CARD[p] || picks.home[p][1] || picks.home[p][0];
        return `<a class="pcard" href="${p}.html" data-cat="${cat || ""}"><span class="pc-img">${ikduPic(p + "/" + f, { alt: ikduAlt(p + "/" + f, name + H.by), sizes: "(max-width:760px) 50vw, 33vw" })}${c ? `<span class="chip"><img src="${c.icon}" alt="${c.label}"></span>` : ""}</span><h3>${name}</h3><span class="pc-sub">${sub}</span></a>`; }).join("")}<a class="pcard pcta${shown.length % 3 ? "" : " row3"}${shown.length % 2 ? "" : " row2"}" href="connect.html" data-cat="cta"><span class="pc-img pc-cta"><span><b>${H.nextQ}</b><em>${H.talk}</em></span></span></a></div></section>`);   // fills the empty grid space (Amr, 2026-10-25), or the whole row when the projects already fill theirs (row3 = laptop, row2 = phone; 2026-12-22); hidden when a filter is on
    // 3) Concept -> Reality
    main.insertAdjacentHTML("beforeend", `<section class="cr-teaser" id="cr-teaser"><a href="transformation.html" class="crt-pair">
        <span class="crt-img">${ikduPic("polysh/render-p08.jpg", { alt: H.cr.r, sizes: "(max-width:760px) 50vw, 40vw" })}<em>${H.cr.r}</em></span>
        <span class="crt-img">${ikduPic("polysh/DSC02600.jpg", { alt: H.cr.d, sizes: "(max-width:760px) 50vw, 40vw" })}<em>${H.cr.d}</em></span></a>
      <div class="crt-text"><h2>${H.cr.h}</h2><p>${H.cr.p}</p><a class="crt-btn" href="transformation.html">${H.cr.btn}</a></div></section>`);
    // 3b) Furniture (Amr, option A, 2026-12-07): same band, photos on the other side
    main.insertAdjacentHTML("beforeend", `<section class="cr-teaser fu-teaser" id="fu-teaser"><a href="furniture.html" class="crt-pair">
        <span class="crt-img">${ikduPic("l-villa/DSC01915.jpg", { alt: ikduAlt("l-villa/DSC01915.jpg", "L-Villa"), sizes: "(max-width:760px) 50vw, 40vw" })}</span>
        <span class="crt-img">${ikduPic("l-villa/DSC01957.jpg", { alt: ikduAlt("l-villa/DSC01957.jpg", "L-Villa"), sizes: "(max-width:760px) 50vw, 40vw" })}</span></a>
      <div class="crt-text"><h2>${H.fu.h}</h2><p>${H.fu.p}</p><a class="crt-btn" href="furniture.html">${H.fu.btn}</a></div></section>`);
    // 4) "What we do": the existing intro text gets a heading and the three services
    const intro = document.querySelector(".intro");
    if (intro) {
      intro.querySelectorAll(".what, .svc-links, .more").forEach(e => e.remove());   // pre-rendered copies
      intro.insertAdjacentHTML("afterbegin", `<p class="what label">${H.what}</p>`);
      intro.insertAdjacentHTML("beforeend", `<div class="svc-links">${H.svc.map(([t, a]) => `<a href="${a === "designers" ? "designers.html" : "about.html#" + a}">${t}</a>`).join("")}</div><a class="more" href="about.html">${H.more}</a>`);
    }
  })();

  // Set zoom per photo based on how much of it the frame already cuts off.
  // Photos listed here always fill the frame (cropped, never blurred sides) — e.g. close-ups.
  const ALWAYS_FILL = ["m-villa/DSC09755-1.jpg"];
  // Which part of a photo to keep when it's cropped: "left-right% top-bottom%" (50% 50% = centre)
  const FOCUS = { "l-villa/DSC01968.jpg": "74% 50%", "m-villa/DSC09366.jpg": "22% 50%", "l-villa-2/DSC05012--1.jpg": "38% 50%" };   // m-villa: keep the staircase in the phone crop
  // Zoom out that ENDS on a chosen frame: show the photo from `from` to `to` (0 = left edge, 1 = right edge).
  // L-Villa garden: ends with the building's left end just visible and the palm tree in the middle.
  const END_FRAME = { "l-villa/DSC02021.jpg": { from: .10, to: .78 } };
  // Photos always shown whole (nothing cropped); leftover space gets a blurred copy of the photo
  const ALWAYS_WHOLE = [];

  function endFrame(s, img, span) {
    const F = s.clientWidth, H = s.clientHeight, photo = img.naturalWidth / img.naturalHeight;
    const Wr = Math.max(F, H * photo);                        // width of the photo as drawn
    const w = span.to - span.from, uc = span.from + w / 2;    // wanted width + centre (0..1)
    // Draw the whole photo (centred, covering the frame) so moving it never shows an empty edge
    Object.assign(img.style, { width: Wr + 'px', height: Wr / photo + 'px', left: (F - Wr) / 2 + 'px', top: (H - Wr / photo) / 2 + 'px', right: 'auto', bottom: 'auto' });
    const clampT = (t, sc) => Math.min(sc * Wr / 2 - F / 2, Math.max(F / 2 - sc * Wr / 2, t));
    const s1 = Math.max(1, F / (w * Wr)), s0 = s1 * 1.08;
    s.style.setProperty('--s1', s1); s.style.setProperty('--t1', clampT(-s1 * (uc - .5) * Wr, s1) + 'px');
    s.style.setProperty('--s0', s0); s.style.setProperty('--t0', clampT(-s0 * (uc - .5) * Wr, s0) + 'px');
  }
  function fitSlides() {
    document.querySelectorAll('.slide').forEach(s => {
      let img = s.querySelector('img.main');
      if (!img) { img = s.querySelector('img'); if (!img) return;   // a later slide whose photo hasn't been added yet (fillSlide)
        img.classList.add('main');
        // a turned phone swaps the tall crop for the wide photo (or back): measure again when the other file arrives
        img.addEventListener('load', () => { clearTimeout(rt); rt = setTimeout(fitSlides, 50); });
        (img.closest('picture') || img).insertAdjacentHTML('beforebegin', `<img class="bg" src="${img.dataset.pic ? ikduThumb(img.dataset.pic) : img.src}" alt="" loading="lazy">`); }
      const pic = img.dataset.pic || img.src;
      const set = () => {
        if (!img.naturalWidth) return;
        const frame = s.clientWidth / s.clientHeight, photo = img.naturalWidth / img.naturalHeight;
        // upright phones get a tall crop of the photo (site.js, tall:true): it is already cut around its focus point,
        // and it keeps the gentle zoom the wide photo had there
        const tallCrop = /-p\d+\.webp$/.test(img.currentSrc || '');
        const crop = tallCrop ? 2 : Math.max(frame / photo, photo / frame);  // 1 = perfect fit, 2 = half the photo hidden
        const fill = ALWAYS_FILL.some(p => pic.endsWith(p));
        const focus = !tallCrop && Object.keys(FOCUS).find(p => pic.endsWith(p));
        img.style.objectPosition = focus ? FOCUS[focus] : '';
        const ef = !tallCrop && Object.keys(END_FRAME).find(p => pic.endsWith(p));
        s.classList.toggle('custom', !!ef);
        if (ef) { s.classList.remove('fit'); endFrame(s, img, END_FRAME[ef]); return; }
        const whole = ALWAYS_WHOLE.some(p => pic.endsWith(p));
        // on phones AND upright tablets (frame taller than wide) photos fill the screen (cropped) instead of sitting small on a
        // blurred copy: on an upright iPad the blur filled most of the screen and looked like a photo that never finished loading (2026-09-30)
        const phone = innerWidth <= 760 || frame < 1;
        s.classList.toggle('fit', (crop > 1.7 && !fill && !phone) || whole);
        const zoom = crop > 1.35 ? .03 : crop > 1.15 ? .05 : .08;
        s.style.setProperty('--zoom', zoom);
        s.style.setProperty('--pan', crop > 1.15 ? '0%' : '1.2%');
      };
      img.complete ? set() : img.addEventListener('load', set, { once: true });
    });
  }
  fitSlides();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitSlides, 200); });
  // Adds a slide's photo when its turn is near (the opening slideshow starts with two photos only).
  function fillSlide(s) {
    if (!s || !s.dataset.key || s.querySelector('img')) return;
    s.insertAdjacentHTML('beforeend', ikduPic(s.dataset.key, { alt: s.dataset.alt || '', tall: true }));
    s.querySelector('img').loading = 'eager';
    fitSlides();
  }

  // Each project section cycles its own photos while it is on screen
  document.querySelectorAll('.project').forEach(sec => {
    const slides = [...sec.querySelectorAll('.slide')], bar = sec.querySelector('.dots');
    // Timing (Amr, 2026-09-27): the FIRST switch comes after 1.5 s (to hook people scrolling), then every 2 s.
    // Starts again from 1.5 s each time the project comes back into view. The current photo's line fills over the same time.
    // Slowed down (Amr, 2026-09-29): first switch after 2 s, then every 3 s.
    const FIRST_MS = 2000, NEXT_MS = 3000;
    // iPad fix (2026-09-29): photos start downloading one screen BEFORE the project comes into view, and the loop never
    // switches to a photo that hasn't arrived yet (it used to switch to a blank / half-loaded photo on slow connections).
    const imgOf = n => slides[n].querySelector("picture img, img:not(.bg)");
    const warm = () => slides.forEach((s, n) => { const im = imgOf(n); if (im && im.loading === "lazy") im.loading = "eager"; });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { warm(); o.disconnect(); } }, { rootMargin: "100% 0px" }).observe(sec);
    // a slide without a photo yet gets it now and counts as not ready until it has arrived
    const ready = n => { fillSlide(slides[n]); const im = imgOf(n); return !!im && im.complete && im.naturalWidth > 0; };
    // One small line per photo (shows how many photos there are); the current one fills up. Back by Amr's request 2026-09-27, a bit bigger.
    bar.innerHTML = slides.map(() => "<span></span>").join("");
    const dots = [...bar.children];
    let i = -1, timer = null;
    const restartBar = ms => { bar.style.setProperty('--dur', ms + 'ms'); dots.forEach((d, n) => d.classList.toggle('on', n === i)); bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); };
    const cap = sec.classList.contains("showreel") && sec.querySelector(".caption"), hit = sec.querySelector(".hit");
    const sync = () => {                               // showreel: caption, category icon and links follow the current project
      if (!cap) return;
      const p = slides[i].dataset.p, [name, sub] = H.info[p] || [p, ""], c = window.IKDU_CATS[window.IKDU_PROJECT_CAT[p]];
      cap.querySelector("h2").textContent = name; cap.querySelector("p").textContent = sub;
      cap.querySelector(".view").href = hit.href = p + ".html"; hit.setAttribute("aria-label", name);
      const ic = cap.querySelector(".cat img"); if (c) { ic.src = c.icon; ic.alt = c.label; cap.querySelector(".cat").hidden = false; } else cap.querySelector(".cat").hidden = true;
    };
    const show = ms => {
      i = (i + 1) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('on', n === i));
      fillSlide(slides[(i + 1) % slides.length]);   // start downloading the photo after this one
      sync(); restartBar(ms);
    };
    const next = ms => { timer = setTimeout(function tick() {                                  // chain: each photo waits its own time
      if (!ready((i + 1) % slides.length)) { timer = setTimeout(tick, 250); return; }         // next photo not loaded yet: keep this one a bit longer
      show(NEXT_MS); next(NEXT_MS);
    }, ms); };
    show(FIRST_MS);
    if (slides.length < 2) bar.hidden = true;
    new IntersectionObserver(([e]) => {
      // the build (tools/make_site.py) saves the page with the slideshow still on its first photo: later photos must not be baked in
      if (e.isIntersecting && !timer && slides.length > 1 && !/IKDU-bake/.test(navigator.userAgent)) { restartBar(FIRST_MS); next(FIRST_MS); }
      if (!e.isIntersecting && timer) { clearTimeout(timer); timer = null; bar.classList.remove('run'); }
    }, { threshold: .5 }).observe(sec);
  });

  const hdr = document.getElementById('hdr');
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Category filters on the project grid (also opened by #cat-villa links from the menu / About page)
  const grid = document.getElementById("projects");
  function filter(cat, scroll) {
    document.querySelectorAll(".pcard").forEach(c => c.hidden = !!cat && c.dataset.cat !== cat);
    document.querySelectorAll(".filters a").forEach(a => a.classList.toggle("on", cat ? a.dataset.cat === cat : a.hasAttribute("data-all")));
    history.replaceState(null, "", location.pathname + (cat ? "#cat-" + cat : ""));
    if (scroll && grid) grid.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('.filters a, a[href*="#cat-"]');
    if (!a) return;
    if (a.hasAttribute("data-all")) { e.preventDefault(); filter(null, false); return; }
    const m = a.getAttribute("href").match(/#cat-([a-z-]+)/);
    if (!m) return;
    e.preventDefault(); filter(m[1], !a.closest(".filters"));
  });
  const startCat = new URLSearchParams(location.search).get("cat") || (location.hash.match(/^#cat-([a-z-]+)/) || [])[1];
  if (startCat) setTimeout(() => filter(startCat, true), 200);
  addEventListener('scroll', () => hdr.classList.toggle('small', scrollY > 60), { passive: true });
  const h = location.hash.slice(1); if (h && !h.startsWith('cat-')) setTimeout(() => { document.getElementById(h)?.scrollIntoView(); hdr.classList.toggle('small', scrollY > 60); }, 300);
