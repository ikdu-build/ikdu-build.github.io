// Shared script for the 5 project pages. The project comes from <body data-project="…">.
  // Project info. [Brackets] = still to confirm with Amr.
  const PROJECTS = {
    "polysh":  { name:"Polysh", sub:"Nail spa · Full fit-out · Arkan, Sheikh Zayed",
                 facts:{ Location:"Arkan, Sheikh Zayed", Type:"Commercial · Nail spa", Scope:"Full fit-out + furniture", Year:"2025" },
                 credit:"Designed by Sarah Awad. Built by IKDU for Saqala Studio.",   // Amr, 2026-10-25 (Sarah Awad asked to be credited under her name; final wording agreed by Amr and his cousin 2026-10-27; Saqala Studio is plain text for now (link to saqalastudio.com removed 2026-11-03, see README to restore))
                 intro:"From bare concrete to a nail spa, with the furniture made to measure.",
                 // film (2026-11-12): muted loop made from Amr's reel (assets/video/, see README); ratio = width / height
                 film:[{ file:"polysh-build-720", ratio:"9/16", tag:"build" }, { file:"polysh-reel-720", ratio:"9/16", tag:"done" }],   // build = tools/make_polysh_build_reel.py (Amr's site clips, 2026-11-13)
                 // gallery in this exact order (Amr, 2026-09-28): lounge, [massage room alcove | vault | vault in the mirror] full width (storefront is now the "after" of the shopfront sequence) (IMG_1862 removed)
                 gallery:["DSC02645.jpg", "DSC02619.jpg", "DSC02600.jpg", ["20260510_215911-alcove.jpg", "20260510_215836.jpg", "20260510_223606.jpg"], "IMG_0959.jpg"] },   // 2026-12-10 (Amr): only the mirror changes (223606, was 215941), old alcove + skylight kept; 223628 is used in Concept to Reality only; page closes on the storefront IMG_0959
    "s-roof":  { name:"S-Roof", sub:"Rooftop · Design + build · The Courtyards, Sodic, Sheikh Zayed",
                 facts:{ Location:"The Courtyards, Sodic, Sheikh Zayed", Type:"Residential · Rooftop", Scope:"Design + build", Year:"2026" },
                 credit:"Designed with Saqala Studio. Built by IKDU.",   // Amr, 2026-10-25: co-designed with Saqala Studio
                 intro:"From bare concrete to an outdoor living room, with the couch, bar and rotating table poured in terrazzo on site.",
                 ba:[["IMG-20251218-WA0024.jpg","IMG-20251230-WA0007.jpg","IMG_1016-soft.jpg"]],
                 detail:[["DSC09938.jpg","DSC09947.jpg","Rotating table · tucks into the counter"]],
                 // gallery in this exact order (Amr, 2026-09-28): the whole-roof overview first, then the close-ups
                 gallery:["DSC09787.jpg", "DSC00057.jpg", "DSC09885.jpg", "DSC00011.jpg"] },
    "m-villa": { name:"M-Villa", sub:"Villa · Design + build · Mountain View, New Cairo", cover:"DSC09366.jpg",   // cover (Amr, 2026-09-28): the old first photo is also the "after" in before/after
                 facts:{ Location:"Mountain View, New Cairo", Type:"Residential · Villa", Scope:"Design + build", Year:"2026" },
                 intro:"From a raw concrete shell to a home, with book-matched Italian marble across the floors.",
                 ba:[["20230917_135241.jpg","DSC09375.jpg"]],
                 detail:[["DSC09527.jpg","DSC09518.jpg","Hidden door · flush with the timber slat wall"],
                         ["DSC09530-HDR-2.jpg","DSC09538-HDR-1.jpg","Hidden bathroom storage · behind the mirror"]],
                 // gallery in this exact order (Amr, 2026-09-28): tall photos pair up two by two
                 gallery:["DSC09599.jpg", "DSC09722.jpg", "DSC09712.jpg", "DSC09737.jpg", "DSC09755-1.jpg", "DSC09717.jpg", "DSC09617.jpg"] },
    "l-villa":    { name:"L-Villa", sub:"Villa · Design + build · Legenda, Sheikh Zayed", cover:"DSC05117--1.jpg",   // street front, lamp post kept (Amr 2026-11-28)
                
                 facts:{ Location:"Legenda, Sheikh Zayed", Type:"Residential · Villa", Scope:"Design + build, inside + out", Year:"2023" },
                 intro:"From a concrete structure to a home finished inside and out: our first big project.",
                 ba:[["20230329_110331.jpg","DSC01968.jpg"]],
                 // fixed order (Amr, 2026-10-01): the gallery ends on the garden terrace with the palm tree, after the bathrooms
                 gallery:["DSC01954.jpg", "DSC02012.jpg", "DSC05037--1.jpg", "DSC01988.jpg", "DSC01948.jpg", "DSC01972.jpg", "DSC02021.jpg"] },   // 2026-11-26: pro shoot adds street front, dining, terrace; DSC01980 out (rumpled throw). 2026-12-07 (Amr): ends on DSC02021 again (the cool, empty terrace), DSC05057 (warm, with furniture) out. 2026-12-09: master bedroom DSC01964 out (the client asked Amr to remove it)
    // L-Villa II (Amr, 2026-09-29): L-Villa's mirror twin next door; its own page with the 4 real photos from the pro shoot. More after its full shoot.
    "l-villa-2":  { name:"L-Villa II", sub:"Villa · Design + build · Legenda, Sheikh Zayed", cover:"DSC05012--1.jpg",   // pro shoot 2026-11-25 (Amr 26 Nov: the 4 old photos replaced)
                 facts:{ Location:"Legenda, Sheikh Zayed", Type:"Residential · Villa", Scope:"Design + build, inside + out", Year:"2024" },
                 intro:"From a concrete structure to L-Villa's mirror twin next door, finished to the same standard.",
                 gallery:[["DSC05157--1.jpg", "DSC05267--1.jpg"], "DSC04906.jpg", ["DSC04921.jpg", "DSC04637.jpg"], "DSC04766.jpg", ["DSC04971.jpg", "DSC05239--1.jpg"], "DSC05184--1.jpg"] },   // DSC04696 bathroom off for now (Amr 2026-11-30), back when the photographer sends the fixed version;   // door outside + in, hall, glass stair + upper hall, living, parquet room + close-up, bathroom, roof (2026-11-26; living room = DSC04766, which also shows the kitchen (Amr 2026-11-28), in place of DSC04746)
    "sane":    { name:"Sane", sub:"Kids' art space · Masyaf & Almaza, North Coast", cover:"8379CE78-E7CE-4747-A89E-ADBB7ABB8C41_1_201_a.jpg",
                 facts:{ Location:"Masyaf & Almaza, North Coast", Type:"Education · Kids' space", Scope:"Landscape · Interiors · Furniture", Year:"2025" },
                 intro:"From a bare shell to a summer school made for play, fitted out inside and in the garden, from the concrete pathways to the children's furniture.",
                 credit:"Designed by Saqala Studio, built with IKDU.",   // Amr 2026-12-06 ("go 1", via Marketing); Saqala Studio plain text like Polysh/S-Roof (2026-11-03 rule)
                 // films dropped (Amr 2026-12-06): the shell shots suggest IKDU built the building, the wet path showed an irrigation
                 // issue fixed later, and it's phone footage only. Script + clips kept: put back film:[{ file:"sane-build-720", ratio:"9/16",
                 // tag:"build" }, { file:"sane-done-720", ratio:"9/16", tag:"done" }] and empty SKIP_NAMES in make_site.py to restore.
                 ba:[["20250712_013724.jpg","20250712_200146.jpg","B683608E-4465-4A96-A7F7-BF87F5D8CE59_1_201_a.jpg"]],   // after = B683608E so C361BE98 can close the page (Amr 2026-12-06, option A)
                 // gallery (Amr 2026-12-06): landscape first (his real work), then a few interiors, ending on C361BE98 full width.
                 // new-2 / new / new-4 (furniture filler) taken off; the Masyaf kitchen from Downloads left out (447 px, too small)
                 gallery:["new-7.jpg", ["DSC04502-Edit-3.jpg", "new-6.jpg"], "sane-kitchen.jpg", ["almaza-lounge.jpg", "20250823-DSC04416-Edit.jpg"], "new-5.jpg", "C361BE98-8ECD-4E9E-B90A-B857DB3771C2_1_201_a.jpg"] }
  };

  const key = document.body.dataset.project;   // each project page says which project it is: <body data-project="l-villa">

  // Arabic text for ar/<project>.html (DRAFT for Amr's approval, Egyptian register, written in Arabic).
  // Photos, before/after and details still come from PROJECTS above; only the words change.
  const PROJECTS_AR = {
    "polysh":      { name:"Polysh", sub:"سبا أظافر · تشطيب وتجهيز كامل · أركان، الشيخ زايد",
                     facts:{ "المكان":"أركان، الشيخ زايد", "النوع":"تجاري · سبا أظافر", "نطاق العمل":"تشطيب وتجهيز كامل + الأثاث", "السنة":"2025" },
                     credit:"التصميم: سارة عوض. التنفيذ: إكدو لصالح Saqala Studio.",
                     intro:"من الخرسانة إلى سبا للأظافر، مع أثاث مصنوع على المقاس." },
    "s-roof":      { name:"S-Roof", sub:"سطح · تصميم وتنفيذ · ذا كورتياردز، سوديك، الشيخ زايد",
                     facts:{ "المكان":"ذا كورتياردز، سوديك، الشيخ زايد", "النوع":"سكني · سطح", "نطاق العمل":"تصميم وتنفيذ", "السنة":"2026" },
                     credit:"صُمّم بالتعاون مع Saqala Studio، ونفّذته إكدو.",
                     intro:"من الخرسانة إلى جلسة خارجية متكاملة، مع أريكة وبار وطاولة دوّارة من التيرازو المصبوب في الموقع." },
    "m-villa":     { name:"M-Villa", sub:"فيلا · تصميم وتنفيذ · ماونتن فيو، القاهرة الجديدة",
                     facts:{ "المكان":"ماونتن فيو، القاهرة الجديدة", "النوع":"سكني · فيلا", "نطاق العمل":"تصميم وتنفيذ", "السنة":"2026" },
                     intro:"من هيكل خرساني إلى بيت متكامل، مع رخام إيطالي بأسلوب بوك ماتش يمتد عبر الأرضيات." },
    "l-villa": { name:"L-Villa", sub:"فيلا · تصميم وتنفيذ · ليجندا، الشيخ زايد",
                     facts:{ "المكان":"ليجندا، الشيخ زايد", "النوع":"سكني · فيلا", "نطاق العمل":"تصميم وتنفيذ، من الداخل والخارج", "السنة":"2023" },
                     intro:"من هيكل خرساني إلى بيت مكتمل من الداخل والخارج: أول مشروع كبير لنا." },
    "l-villa-2": { name:"L-Villa II", sub:"فيلا · تصميم وتنفيذ · ليجندا، الشيخ زايد",
                     facts:{ "المكان":"ليجندا، الشيخ زايد", "النوع":"سكني · فيلا", "نطاق العمل":"تصميم وتنفيذ، من الداخل والخارج", "السنة":"2024" },
                     intro:"من هيكل خرساني إلى التوأم المعكوس لـ L-Villa بجوارها، بالمستوى نفسه." },
    "sane":        { name:"Sane", sub:"مساحة فنية للأطفال · مصيف وألماظة، الساحل الشمالي",
                     facts:{ "المكان":"مصيف وألماظة، الساحل الشمالي", "النوع":"تعليمي · مساحة للأطفال", "نطاق العمل":"تنسيق حدائق · تشطيب داخلي · أثاث", "السنة":"2025" },
                     intro:"من هيكل خالٍ إلى مدرسة صيفية مهيّأة للّعب، جُهّزت من الداخل وفي الحديقة، من الممرات الخرسانية إلى أثاث الأطفال.",
                     credit:"التصميم: Saqala Studio، والتنفيذ بالشراكة مع إكدو." }
  };
  // Detail-slider captions in Arabic, by the first ("closed") photo
  const DETAIL_AR = { "DSC09938.jpg": "طاولة دوّارة · تختفي داخل كاونتر التيرازو", "DSC09530-HDR-2.jpg": "تخزين مخفي في الحمّام · خلف المرآة", "DSC09527.jpg": "باب مخفي · على مستوى جدار الشرائح الخشبية" };
  const U = window.IKDU_AR
    ? { ba:"قبل / بعد", drag:"اسحب الخط للمقارنة.", story:"من موقع خالٍ إلى مكان مكتمل.", steps:["قبل", "أثناء التنفيذ", "بعد"],
        before:"قبل", after:"بعد", detail:"تفاصيل", dragMove:"اسحب الخط لترى كيف يعمل.", concept:"تصميم ثلاثي الأبعاد", conceptLink:"شاهد التصميم الثلاثي الأبعاد بجانب المكان بعد التنفيذ ←", ccTitle:"من التصميم إلى التنفيذ", ccText:"التصميم الثلاثي الأبعاد لهذا المشروع بجانب المكان بعد التنفيذ.", ccBtn:"شاهدها جميعًا ←", delivered:"تم التنفيذ", by:" من إكدو", knob:"اسحب", slider:"مقارنة قبل وبعد",
        film:"بالفيديو", filmText:"جولة قصيرة في المكان بعد التنفيذ.", filmText2:"أثناء التنفيذ، وبعده.", filmTags:{ build:"أثناء التنفيذ", done:"بعد التنفيذ" }, filmAlt:"فيديو قصير للمشروع", play:"تشغيل", pause:"إيقاف" }
    : { ba:"Before / after", drag:"Drag the line to compare.", story:"From bare site to finished space.", steps:["Before", "Building", "After"],
        altSteps:["Before", "During", "After"], before:"Before", after:"After", detail:"In detail", dragMove:"Drag the line to see it move.", concept:"3D concept", conceptLink:"See the 3D concept next to the finished space →", ccTitle:"From 3D concept to reality", ccText:"This project's 3D design next to the finished space.", ccBtn:"See all of them →", delivered:"Delivered", by:" by IKDU", knob:"Drag", slider:"Before and after comparison",
        film:"On film", filmText:"A short walk through the finished space.", filmText2:"The build, and the finished space.", filmTags:{ build:"Building", done:"Finished" }, filmAlt:"Short film of the project", play:"Play", pause:"Pause" };
  U.altSteps ??= U.steps;
  const P = window.IKDU_AR ? { ...PROJECTS[key], ...PROJECTS_AR[key] } : PROJECTS[key];
  const NAME = k => (window.IKDU_AR ? PROJECTS_AR[k] : PROJECTS[k]).name;
  // Picks come from the saved snapshot (data.js, written by the picker via serve.py), so every browser shows the same.
  let picks = window.IKDU_PICKS;
  const order = picks?.order || Object.keys(PROJECTS);

  // photos list via site.js's asset path, so it also works on /ar/ pages and on the live site
  fetch(window.IKDU_ASSETS + "/photos.json").then(r => r.json()).catch(() => window.IKDU_PHOTOS).then(all => {
    // Before/after: saved in the picker wins; otherwise use the defaults above
    // Sliders (2 photos) always come before 3-step stories; otherwise keep the saved order
    const comps = [...(picks?.ba?.[key]?.length ? picks.ba[key] : (P.ba || []))].sort((a, b) => a.length - b.length);
    // Photos: home-loop picks first, then project-page picks; if nothing picked yet, use everything
    const beforeFiles = comps.flatMap(c => c.slice(0, -1));
    let photos = picks ? [...(picks.home[key] || []), ...(picks.gallery[key] || [])] : [];
    if (!photos.length) photos = all[key].map(x => x.f);
    photos = photos.filter(f => !beforeFiles.includes(f));  // before/building shots live in the comparison, not the gallery

    // the page title is written by tools/make_site.py (SEO titles, 2026-12-22), not here
    // Cover: project setting if given, else the first photo. Gallery skips the cover and every photo already in a comparison.
    const cover = P.cover || photos[0];
    const details = picks?.detail?.[key]?.length ? picks.detail[key] : (P.detail || []);
    const compFiles = [...comps.flat(), ...details.flatMap(d => d.slice(0, 2))];
    const alt = f => ikduAlt(key + "/" + f, P.name + U.by);
    const dims = Object.fromEntries(all[key].map(x => [x.f, x]));   // w/h from photos.json (2026-09-29): space is reserved before a photo loads
    const pic = (f, o = {}) => ikduPic(key + "/" + f, { alt: alt(f), w: dims[f]?.w, h: dims[f]?.h, ...o });
    const ratio = f => dims[f]?.w ? dims[f].w / dims[f].h : 0;
    // resolves when every photo has finished loading (or failed), so animations never run on photos still arriving (iPad fix)
    const loaded = ims => Promise.all(ims.map(im => im.complete && im.naturalWidth ? 0 : new Promise(r => {
      im.loading = "eager"; im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); setTimeout(r, 8000);
    })));
    const imRatio = im => im.naturalWidth ? im.naturalWidth / im.naturalHeight : (+im.getAttribute("width") / +im.getAttribute("height") || 0);
    const coverEl = document.getElementById("coverImg");   // on a pre-rendered page it already sits inside a <picture>: replace the whole thing
    (coverEl.closest("picture") || coverEl).outerHTML = pic(cover, { id: "coverImg", eager: true, tall: true });   // tall: upright phones get the 2:3 crop (site.js)
    // which part of a cover to keep when a wide screen crops its top and bottom (default: the middle)
    const COVER_POS = { "l-villa-2/DSC05012--1.jpg": "50% 92%" };   // keep the terrace the tree stands in (Amr, 2026-11-28)
    const cpos = COVER_POS[key + "/" + cover]; if (cpos) document.getElementById("coverImg").style.objectPosition = cpos;
    document.getElementById("name").textContent = P.name;
    document.getElementById("sub").textContent = P.sub;
    // Facts not filled in yet (written as "[...]") are left out, so no placeholders show
    const facts = Object.entries(P.facts).filter(([, v]) => v && !v.startsWith("["));
    const factsEl = document.getElementById("facts");
    factsEl.style.setProperty("--n", facts.length);
    factsEl.innerHTML = facts.map(([k, v]) => `<div><span class="label">${k}</span><b>${v}</b></div>`).join("");
    document.getElementById("intro").textContent = P.intro;
    // Concept -> Reality (Amr, 2026-11-13, option A): two of the project's 3D-design / finished-space pairs sit IN the page,
    // after Before / after, with a quiet link to the full page. The small card under the intro (2026-09-30) was either missed
    // or took visitors away before they had seen the project. Pairs come from tools/make_transformation.py (PAIRS); for Polysh
    // the reception and the stations, because the lounge photo is already in its gallery.
    const CR = { "polysh": [["render-p04.jpg", "DSC02608.jpg"], ["render-p09.jpg", "DSC02634.jpg"]],
                 "s-roof": [["render-R3-9.jpg", "DSC09930.jpg"], ["render-1_3.jpg", "IMG_1011-soft.jpg"]],
                 "l-villa": [["render-k101-crop.jpg", "DSC02001.jpg"], ["render-k102-crop.jpg", "DSC02011.jpg"]] };
    document.querySelectorAll(".concept-link, .concept-card, .credit, .crp").forEach(e => e.remove());   // pre-rendered copies (and the old link / card)
    if (CR[key]) document.getElementById("ba").insertAdjacentHTML("afterend", `<section class="ba-wrap crp" id="concept"><h2 class="serif">${U.ccTitle}</h2><p>${U.ccText}</p>${
      CR[key].map(pair => { const rs = pair.map(f => ratio(f) || 1.5);   // each picture's width follows its shape, so both end at the same height
        return `<div class="crp-row" style="--sum:${(rs[0] + rs[1]).toFixed(3)}">${pair.map((f, n) => { const tag = n ? U.delivered : U.concept;
          return `<figure class="crp-item" style="flex-grow:${rs[n].toFixed(3)}">${pic(f, { alt: `${tag}: ${alt(f)}`, sizes: "(max-width:760px) 100vw, 600px" })}<span class="chip3d">${tag}</span></figure>`; }).join("")}</div>`; }).join("")
      }<p class="crp-more"><a href="transformation.html#${key}">${U.ccBtn}</a></p></section>`);
    // credits (Amr, 2026-10-25): who designed / helped, as a small line under the description
    if (P.credit) document.getElementById("intro").insertAdjacentHTML("afterend", `<p class="credit">${P.credit}</p>`);

    if (comps.length) {
      const hasSlider = comps.some(c => c.length === 2);
      document.getElementById("ba").innerHTML = `<h2 class="serif">${U.ba}</h2><p>${hasSlider ? U.drag : U.story}</p>` +
        comps.map(c => c.length === 3
          ? `<div class="steps"><div class="frame">${c.map((f, i) => pic(f, { alt: `${U.altSteps[i]}: ${alt(f)}`, cls: i ? "" : "on", sizes: "(max-width:760px) 100vw, 1120px" })).join("")}<div class="dots" aria-hidden="true"><span></span><span></span><span></span></div></div>
              <div class="tabs">${U.steps.map((t, i) => `<button class="${i ? "" : "on"}">${t}</button>`).join("")}</div></div>`
          : `<div class="ba compare">${pic(c[1], { alt: `${U.after}: ${alt(c[1])}`, sizes: "(max-width:760px) 100vw, 1120px" })}${pic(c[0], { alt: `${U.before}: ${alt(c[0])}`, cls: "before", sizes: "(max-width:760px) 100vw, 1120px" })}
              <span class="line"></span><span class="knob" aria-hidden="true">${U.knob}</span><span class="tag b label">${U.before}</span><span class="tag a label">${U.after}</span></div>`).join("");

      document.querySelectorAll("#ba img").forEach(im => im.loading = "eager");   // iPad fix: only a few photos, load them now (not "when needed")
      document.querySelectorAll(".steps").forEach(el => {
        const imgs = el.querySelectorAll("img"), tabs = el.querySelectorAll("button"), dots = el.querySelectorAll(".dots span");
        // a very wide finished (last) photo widens the frame, so shots like the Polysh shopfront aren't cut at the sides
        const last = imgs[imgs.length - 1], frame = el.querySelector(".frame");
        const shapeFrame = () => { const r = last.naturalWidth / last.naturalHeight; if (r > 1.5) { frame.style.aspectRatio = r; el.style.setProperty("--r", r); } };   // only wider than the usual 3:2; --r keeps it within the screen height
        last.complete ? shapeFrame() : last.addEventListener("load", shapeFrame, { once: true });
        let i = 0, timer = null;
        const go = n => {
          i = n % 3;
          imgs.forEach((im, k) => im.classList.toggle("on", k === i));
          tabs.forEach((t, k) => t.classList.toggle("on", k === i));
          // timer like the home page: one small white line per photo on the picture, the current one fills
          dots.forEach((d, k) => { d.classList.remove("on"); if (k === i) { void d.offsetWidth; d.classList.add("on"); } });
        };
        // 2.5 s per photo, but the first switch comes after 1.5 s (Amr, 2026-09-29, like the home page); the current line fills over the same time
        const FIRST_MS = 1500, STEP_MS = 2500;
        let first = true;
        const play = () => {
          clearTimeout(timer);
          const ms = first ? FIRST_MS : STEP_MS; first = false;
          dots.forEach(d => d.style.setProperty("--dur", ms + "ms"));
          timer = setTimeout(() => { go(i + 1); play(); }, ms);
        };
        tabs.forEach((t, k) => t.onclick = () => { go(k); play(); });
        // tap/click the photo to skip to the next one (Amr, 2026-09-29)
        frame.style.cursor = "pointer";
        frame.addEventListener("click", () => { go(i + 1); play(); });
        // the sequence starts only once all three photos have arrived (on a slow iPad it used to switch to photos still loading)
        new IntersectionObserver(([e]) => { if (e.isIntersecting) loaded([...imgs]).then(() => { first = true; go(0); play(); }); else clearTimeout(timer); }, { threshold: .5 }).observe(el);
      });
    }

    // Details: same drag slider, no Before/After labels (rotating table, hidden door...)
    if (details.length) {
      // two details sit side by side (phones: stacked); being in the same row, their automatic wipes run together
      const two = details.length === 2, size = two ? "(max-width:760px) 100vw, 560px" : "(max-width:760px) 100vw, 1120px";
      document.getElementById("detail").innerHTML = `<h2 class="serif">${U.detail}</h2><p>${U.dragMove}</p><div class="detail-row${two ? " two" : ""}">` +
        details.map(([a, b, cap]) => `<div class="detail-item"><div class="ba">${pic(b, { sizes: size })}${pic(a, { cls: "before", sizes: size })}
          <span class="line"></span><span class="knob" aria-hidden="true">${U.knob}</span></div>${(window.IKDU_AR ? DETAIL_AR[a] : cap) ? `<p class="ba-cap">${window.IKDU_AR ? DETAIL_AR[a] : cap}</p>` : ""}</div>`).join("") + `</div>`;
      document.querySelectorAll("#detail img").forEach(im => im.loading = "eager");
    }

    document.querySelectorAll(".ba").forEach(el => {
      const first = el.querySelector("img");
      const shape = () => { const r = first.naturalWidth / first.naturalHeight; el.style.setProperty("--ar", r); el.style.setProperty("--arn", r); };
      first.complete && first.naturalWidth ? shape() : first.addEventListener("load", shape, { once: true });
      // --x = where the line is, 0-100 (% from the left).
      // EN: finished photo on the LEFT of the line, before on the right. The intro sweeps the line left -> right and the
      //     handle stays on the right at the end (Amr, 2026-09-27). AR: mirrored (line right -> left, handle stays on the left).
      const rtl = document.dir === "rtl", FROM = rtl ? 100 : 0, TO = rtl ? 0 : 100;   // FROM = all before, TO = all after
      const set = x => { x = Math.min(100, Math.max(0, x)); el.style.setProperty("--x", x + "%"); el.setAttribute("aria-valuenow", Math.round(rtl ? 100 - x : x)); el._x = x; };
      el.tabIndex = 0; el.setAttribute("role", "slider"); el.setAttribute("aria-valuemin", 0); el.setAttribute("aria-valuemax", 100);
      if (el.classList.contains("compare")) el.setAttribute("aria-label", U.slider);
      let anim = null, used = false;
      const stopAnim = () => { if (anim) cancelAnimationFrame(anim); anim = null; };
      const firstUse = () => { if (!used) { used = true; el.classList.add("used"); } stopAnim(); };
      const move = e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
      el.addEventListener("pointerdown", e => { firstUse(); el.setPointerCapture(e.pointerId); move(e); });
      el.addEventListener("pointermove", e => { if (el.hasPointerCapture(e.pointerId)) move(e); });
      el.addEventListener("keydown", e => {            // keyboard: arrows move the line 5% at a time
        const d = e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0;
        if (d) { e.preventDefault(); firstUse(); set((el._x ?? 50) + d); }
      });
      // Before/after AND "In detail" sliders: open on the first photo, then wipe to the second ONCE when in view, then stop.
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) set(50);
      else {
        set(FROM);
        const io = new IntersectionObserver(([en]) => {
          if (!en.isIntersecting || en.intersectionRatio < .5) return;   // wait until at least half the slider is on screen
          io.disconnect();
          if (used) return;
          // iPad fix (2026-09-29): wipe only after BOTH photos have arrived. It used to start while the "before" photo was still
          // loading, so the "after" photo showed on both sides of the line.
          loaded([...el.querySelectorAll("img")]).then(() => setTimeout(() => {
            if (used) return;
            const t0 = performance.now(), D = 3000;   // 3 s wipe, after a 400 ms pause
            const step = now => {
              const k = Math.min(1, (now - t0) / D), ease = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
              set(FROM + (TO - FROM) * ease);
              anim = k < 1 ? requestAnimationFrame(step) : null;
            };
            anim = requestAnimationFrame(step);
          }, 400));
        }, { threshold: .6 });
        io.observe(el);
      }
    });

    // Film (2026-11-12): a short muted loop of the finished project, above the gallery. It downloads only when the visitor
    // reaches it and plays only while it is on screen. Visitors who ask for less motion get the still picture and a Play button.
    // Layout (Amr, 2026-11-13: the heading on one side left a big empty space): heading above, the film(s) in a centred row.
    // P.film may be one film or a list (e.g. a "building" reel next to the "finished" one).
    document.querySelectorAll(".film").forEach(e => e.remove());   // pre-rendered copy
    const films = [].concat(P.film || []);
    if (films.length) {
      document.getElementById("gallery").insertAdjacentHTML("beforebegin", `<section class="ba-wrap film" id="film"><h2 class="serif">${U.film}</h2><p>${films.length > 1 ? U.filmText2 : U.filmText}</p>
        <div class="film-row${films.length > 1 ? " two" : ""}">${films.map(f => { const v = `${window.IKDU_ASSETS}/video/${f.file}`;
          return `<div class="film-frame" style="--fr:${f.ratio}"><video muted loop playsinline preload="none" poster="${v}-poster.jpg" aria-label="${f.tag ? U.filmTags[f.tag] + ": " : ""}${U.filmAlt}"><source src="${v}.mp4" type="video/mp4"></video>
          <button class="film-btn label" type="button"></button>${f.tag ? `<span class="chip3d">${U.filmTags[f.tag]}</span>` : ""}</div>`; }).join("")}</div></section>`);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelectorAll("#film .film-frame").forEach(frame => {
        const vid = frame.querySelector("video"), btn = frame.querySelector(".film-btn");
        vid.muted = true;
        let wanted = !reduce;   // false once the visitor pauses it
        const label = () => { btn.textContent = vid.paused ? U.play : U.pause; };
        const play = () => { const p = vid.play(); if (p) p.catch(() => {}); };   // a phone in low-power mode may refuse: the Play button stays
        btn.addEventListener("click", () => { wanted = vid.paused; wanted ? play() : vid.pause(); });
        vid.addEventListener("click", () => btn.click());
        vid.addEventListener("play", label); vid.addEventListener("pause", label);
        new IntersectionObserver(([e]) => { if (e.isIntersecting && wanted) play(); else if (!e.isIntersecting) vid.pause(); }, { threshold: .35 }).observe(vid);
        label();
      });
    }

    // Gallery: wide photos full width and uncropped; tall photos side by side in pairs (a lone one sits centred)
    const g = document.getElementById("gallery");
    g.innerHTML = "";   // pre-rendered page: start the gallery fresh
    const orient = Object.fromEntries(all[key].map(x => [x.f, x.o]));
    const list = P.gallery || photos.filter(f => f !== cover && !compFiles.includes(f));   // a project can fix its own gallery order
    const tall = list.filter(f => typeof f === "string" && orient[f] === "P");
    // renders flagged in photos.json (render:true) always carry a "3D concept" label wherever they appear
    const renders = new Set(all[key].filter(x => x.render).map(x => x.f));
    const chip3d = f => renders.has(f) ? `<span class="chip3d">${U.concept}</span>` : "";
    list.forEach(f => {
      if (Array.isArray(f)) {   // ["a.jpg", "b.jpg"] = side by side at the same height, neither cropped (any shapes, e.g. wide + tall)
        // 3 or more photos: on phones they become a swipeable row (next photo peeking, dots below) instead of a tall stack (Amr, 2026-09-29)
        const swipe = f.length >= 3;
        g.insertAdjacentHTML("beforeend", `<div class="duo${swipe ? " swipe" : ""}">${f.map(x => `<figure class="duo-item">${pic(x, { sizes: swipe ? "(max-width:760px) 80vw, 60vw" : "(max-width:760px) 100vw, 60vw" })}${chip3d(x)}</figure>`).join("")}</div>` +
          (swipe ? `<div class="swipe-dots" aria-hidden="true">${f.map((x, n) => `<span${n ? "" : ' class="on"'}></span>`).join("")}</div>` : ""));
        if (swipe) {
          const row = g.lastElementChild.previousElementSibling, dots = g.lastElementChild.children;
          row.addEventListener("scroll", () => {   // the dot of the photo nearest the middle is filled
            const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
            let best = 0, dist = Infinity;
            [...row.children].forEach((fig, n) => { const r = fig.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < dist) { dist = d; best = n; } });
            [...dots].forEach((d, n) => d.classList.toggle("on", n === best));
          }, { passive: true });
        }
        return;
      }
      let cls = "wide";
      if (orient[f] === "P") cls = tall.length % 2 && f === tall[tall.length - 1] ? "solo" : "";
      g.insertAdjacentHTML("beforeend", `<figure class="${cls}"${ratio(f) ? ` style="--r:${ratio(f).toFixed(4)}"` : ""}>${pic(f, { sizes: cls === "wide" ? "100vw" : "(max-width:760px) 100vw, 50vw" })}${chip3d(f)}</figure>`);
    });
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .15 });
    g.querySelectorAll("figure").forEach(f => io.observe(f));
    // Two tall photos side by side end at the same line (Amr, 2026-09-28): both get the shorter photo's shape,
    // the taller one is cropped from the bottom. One column (phones): photos keep their own shape.
    const evenPairs = () => {
      const figs = [...g.querySelectorAll("figure:not(.wide):not(.solo):not(.duo-item)")];
      figs.forEach(f => { f.style.aspectRatio = ""; f.classList.remove("crop", "pair", "first", "second"); });
      const rows = {};
      figs.forEach(f => (rows[f.offsetTop] ??= []).push(f));
      Object.values(rows).filter(r => r.length === 2).forEach(r => {
        const ratios = r.map(f => imRatio(f.querySelector("img")));   // known from photos.json even before the photo loads
        if (ratios.some(x => !x)) return;                 // not loaded yet: the load handler runs this again
        const ar = Math.max(...ratios);                   // wider shape = shorter photo
        r.forEach((f, k) => { f.style.aspectRatio = ar; f.style.setProperty("--r", ar); f.classList.add("crop", "pair", k ? "second" : "first"); });   // --r: the pair shrinks to fit the screen height
      });
    };
    // duo: each photo's width follows its shape (width ÷ height), so both end up exactly the same height
    const duoFit = im => {
      const f = im.closest(".duo-item"), r = imRatio(im); if (!f || !r) return;
      f.style.flexGrow = r;
      // height cap (Amr, 2026-09-29): once both shapes are known, the row is at most as wide as fits the screen height
      const items = [...f.parentElement.children], sum = items.reduce((s, x) => s + (+x.style.flexGrow || 0), 0);
      if (items.every(x => +x.style.flexGrow)) f.parentElement.style.maxWidth = `calc(var(--fit) * ${sum} + ${16 * (items.length - 1)}px)`;
    };
    g.querySelectorAll(".duo-item img").forEach(im => { duoFit(im); if (!im.complete) im.addEventListener("load", () => duoFit(im), { once: true }); });
    g.querySelectorAll("img").forEach(im => im.complete || im.addEventListener("load", evenPairs, { once: true }));
    evenPairs(); addEventListener("resize", evenPairs);

    // Next project, in the same order as the home page
    const nk = order[(order.indexOf(key) + 1) % order.length];
    const nFirst = picks?.home[nk]?.[0] || all[nk][all[nk].length - 1].f;
    const next = document.getElementById("next");
    next.href = `${nk}.html`;
    const nextImg = next.querySelector("img"); (nextImg.closest("picture") || nextImg).outerHTML = ikduPic(nk + "/" + nFirst, { alt: "", max: 1600 });
    next.querySelector("h3").textContent = NAME(nk);
    // Jump to a section if the link asks for one (e.g. l-villa.html#ba)
    const h = location.hash.slice(1); if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 300);
  });
