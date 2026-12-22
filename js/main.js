(() => {
  "use strict";
  const D = window.PORTFOLIO, P = D.profile, C = D.contact;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.ICONS[n] || ""}</svg>`;
  const tags = a => a.map(t => `<li>${t}</li>`).join("");

  /* ---------- Isi konten ---------- */
  $$("[data-bind]").forEach(el => (el.innerHTML = P[el.dataset.bind]));
  $$(".cv-link").forEach(a => (a.href = P.cv));
  $$("[data-about]").forEach(el => {
    const v = D.about[el.dataset.about];
    if (Array.isArray(v)) el.innerHTML = tags(v); else el.textContent = v;
  });

  const socials = [
    ["linkedin", "LinkedIn", C.linkedin], ["mail", "Email", C.email && "mailto:" + C.email],
    ["instagram", "Instagram", C.instagram], ["github", "GitHub", C.github],
    ["phone", "WhatsApp", C.whatsapp]
  ].filter(s => s[2]);
  $$("[data-socials]").forEach(el => (el.innerHTML = socials.map(([i, l, h]) =>
    `<a href="${h}" aria-label="${l}" title="${l}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${icon(i)}</a>`).join("")));
  $$("[data-href]").forEach(a => (a.href = C[a.dataset.href]));

  const words = ["Kepemimpinan", "Team Leader", "Inspeksi", "Pemeliharaan", "Konversi Energi", "Non-Destructive Testing", "Kendaraan Listrik", "Battery Pack LiFePO4", "Troubleshooting", "K3"];
  $(".ticker div").innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join("");

  const gpaNum = parseFloat(String(P.gpa).replace(",", "."));
  $("#educationList").innerHTML = D.education.map(e => `
    <article class="edu-card reveal" style="--pct:${(gpaNum / 4 * 100).toFixed(1)}">
      <div class="edu-main">
        <div class="edu-top"><span class="edu-chip">${icon("calendar")} ${e.period}</span></div>
        <h3>${e.school}</h3>
        <p class="edu-degree">${e.degree}</p>
        <p class="edu-thesis"><b>Tugas akhir:</b> “${e.thesis}”</p>
        <p class="edu-sub">Mata kuliah relevan</p>
        <ul class="tags">${tags(e.courses)}</ul>
      </div>
      <div class="gpa" aria-label="IPK ${P.gpa} dari 4,00">
        <svg class="gpa-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="gpa-track"/><circle cx="60" cy="60" r="52" class="gpa-bar" pathLength="100"/></svg>
        <div class="gpa-text"><strong>${P.gpa}</strong><span>IPK / 4,00</span></div>
      </div>
    </article>`).join("");

  $("#skillGrid").innerHTML = D.skills.map((s, i) => `
    <article class="skill ${s.tone} reveal" style="--i:${i}">
      <header><span class="skill-ic">${icon(s.icon)}</span><h3>${s.title}</h3></header>
      <ul>${s.items.map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join("")}</ul>
    </article>`).join("");

  $("#timeline").innerHTML = D.experience.map((x, i) => `
    <li class="job reveal">
      <div class="job-meta"><span class="period">${x.period}</span><span class="type">${x.type}</span></div>
      <article class="job-card">
        <div><h3>${x.role}</h3><p class="org">${x.org}</p><ul>${tags(x.points)}</ul></div>
        ${x.images && x.images.length
          ? `<button class="job-photo" data-exp="${i}" aria-label="Lihat ${x.images.length} dokumentasi ${x.org}"><img src="${x.images[0][0]}" alt="${x.images[0][1]}" loading="lazy">${x.images.length > 1 ? `<span class="count">${x.images.length} foto</span>` : ""}${icon("zoom-in")}</button>`
          : `<div class="job-photo empty">${icon("image-plus")}<span>Dokumentasi menyusul</span></div>`}
      </article>
    </li>`).join("");

  /* Ilustrasi untuk proyek yang belum punya foto */
  const art = {
    hybrid: `<circle cx="95" cy="70" r="34" fill="#FFD43B"/><path d="M70 190l30-72h100l-30 72z" fill="#0759A5" stroke="#DCEFFD" stroke-width="3"/><path d="M118 118l-18 72M150 118l-22 72M90 142h100M80 166h100" stroke="#62C5F2" stroke-width="2"/><g fill="#62C5F2"><path d="M255 55q18 26 0 34q-18-8 0-34zM295 100q14 20 0 27q-14-7 0-27zM230 115q11 16 0 21q-11-5 0-21z"/></g><path d="M186 160h58v-12h44v44h-44v-14" fill="none" stroke="#FFD43B" stroke-width="4"/>`,
    battery: `<g transform="translate(70 55)"><rect width="260" height="130" rx="16" fill="#0759A5" stroke="#DCEFFD" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<rect x="${20+i*46}" y="22" width="34" height="86" rx="7" fill="${i<4?'#62C5F2':'#FFD43B'}"/>`).join("")}<rect x="40" y="-14" width="34" height="14" fill="#DCEFFD"/><rect x="186" y="-14" width="34" height="14" fill="#FFD43B"/></g>`,
    hydrogen: `<circle cx="120" cy="125" r="62" fill="#0759A5" stroke="#62C5F2" stroke-width="3"/><text x="120" y="142" text-anchor="middle" font-size="52" font-weight="700" fill="#fff">H₂</text><path d="M182 125h60" stroke="#FFD43B" stroke-width="6" stroke-dasharray="10 8" class="flow"/><rect x="246" y="80" width="90" height="90" rx="18" fill="#DCEFFD"/><path d="M296 96l-24 34h18l-6 26 26-36h-18z" fill="#0759A5"/>`,
    drag: `<g fill="none" stroke="#DCEFFD" stroke-width="7" stroke-linecap="round"><circle cx="105" cy="165" r="38"/><circle cx="295" cy="165" r="38"/><path d="M105 165l55-55h80l55 55M160 110l35 55h60l-15-55M240 110l-8-24h28"/></g><path d="M20 90h75M35 115h55M10 140h40" stroke="#FFD43B" stroke-width="6" stroke-linecap="round"/>`
  };
  const thumb = p => p.images.length
    ? `<img src="${p.images[0][0]}" alt="${p.title}" loading="lazy" style="object-position:${p.pos || "50% 30%"}">`
    : `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ${p.title}">${art[p.art] || ""}</svg><span class="illus">Ilustrasi</span>`;

  $("#projectGrid").innerHTML = D.projects.map((p, i) => `
    <article class="project ${p.size} reveal" data-cat="${p.category}">
      <div class="thumb">${thumb(p)}</div>
      <div class="p-info"><span class="cat">${p.category}</span><h3>${p.title}</h3><p>${p.summary}</p>
        <ul class="tags">${tags(p.tech)}</ul>
        <button class="p-open" data-project="${i}">View Details ${icon("arrow-up-right")}</button></div>
    </article>`).join("");

  const cats = ["Semua", ...new Set(D.projects.map(p => p.category))];
  $("#filters").innerHTML = cats.map((c, i) => `<button aria-pressed="${!i}" data-filter="${c}">${c}</button>`).join("");
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const all = b.dataset.filter === "Semua";
    $("#projectGrid").classList.toggle("filtered", !all);
    $$(".project").forEach(p => { p.hidden = !all && p.dataset.cat !== b.dataset.filter; p.classList.add("in"); });
  });

  $("#leadCards").innerHTML = D.leadership.map((l, i) => `
    <article class="lead-card reveal" style="--i:${i}">
      <span class="lead-ic">${icon(l.icon)}</span>
      <div><p class="lead-kicker">${l.kicker}</p><h3>${l.title}</h3><p>${l.text}</p></div>
    </article>`).join("");

  $("#awards").innerHTML = D.achievements.map((a, i) => `
    <article class="award reveal" style="--i:${i}">
      <span class="award-ic">${icon(a.icon)}</span><span class="year">${a.year}</span>
      <h3>${a.rank}</h3><p class="a-title">${a.title}</p><p class="muted">${a.event}</p>
      ${a.photos && a.photos.length ? `<button class="award-photo" data-award="${i}" aria-label="Lihat ${a.photos.length} foto ${a.rank} ${a.title}"><img src="${a.photos[0][0]}" alt="${a.photos[0][1]}" loading="lazy"><span class="count">${a.photos.length} foto</span></button>` : ""}
    </article>`).join("");

  $("#certs").innerHTML = D.certificates.map((c, i) => `
    <button class="cert reveal" style="--i:${i % 3}" data-cert="${i}" data-group="${c.group || "kompetensi"}">
      <span class="paper${c.image ? " has" : ""}">${c.image ? `<img src="${c.image}" alt="" loading="lazy">` : `${icon("award")}<span></span><span></span><span></span>`}</span>
      <span class="kind">${c.kind}</span><b>${c.title}</b><small>${c.issuer}<br>${c.date}</small>
    </button>`).join("");

  const certGroups = [["Semua", "all"], ["Kompetensi & Pelatihan", "kompetensi"], ["Lomba", "lomba"], ["Magang & Organisasi", "magang"]];
  $("#certFilters").innerHTML = certGroups.map(([t, g], i) => `<button aria-pressed="${!i}" data-group="${g}">${t}</button>`).join("");
  $("#certFilters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#certFilters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".cert").forEach(c => { c.hidden = b.dataset.group !== "all" && c.dataset.group !== b.dataset.group; c.classList.add("in"); });
  });

  $("#masonry").innerHTML = D.gallery.map((g, i) => !g.src ? `<div class="shot empty ${g.size || ""} reveal">${icon("image-plus")}<p>${g.caption}</p></div>` : `
    <button class="shot ${g.size || ""} reveal" data-shot="${i}" aria-label="Perbesar: ${g.caption}">
      <img src="${g.src}" alt="${g.caption}" loading="lazy"><span>${g.caption}</span>
    </button>`).join("");

  $("#contactCards").innerHTML = [
    ["mail", "Email", C.email, C.email && "mailto:" + C.email],
    ["linkedin", "LinkedIn", "mohamadrizkifirdous", C.linkedin],
    ["instagram", "Instagram", C.instagram.replace(/^https?:\/\/(www\.)?/, ""), C.instagram],
    ["github", "GitHub", C.github.replace(/^https?:\/\/(www\.)?/, ""), C.github],
    ["map-pin", "Lokasi", P.location, ""]
  ].map(([ic, label, text, href], i) => {
    const inner = `<span class="c-ic">${icon(ic)}</span><span><b>${label}</b>${text || "Segera tersedia"}</span>`;
    return href
      ? `<a class="c-card reveal" style="--i:${i}" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${inner}${icon("arrow-up-right")}</a>`
      : `<div class="c-card off reveal" style="--i:${i}">${inner}</div>`;
  }).join("");

  $$("[data-mail]").forEach(a => (a.href = "mailto:" + C.email));
  const copyBtn = $("#copyMail");
  copyBtn.addEventListener("click", async () => {
    const label = $("span", copyBtn), old = label.textContent;
    try { await navigator.clipboard.writeText(C.email); label.textContent = "Email tersalin"; }
    catch { label.textContent = C.email; }
    setTimeout(() => (label.textContent = old), 2200);
  });
  const qform = $("#qform"), note = $("#qNote");
  qform.addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#qName").value.trim(), s = $("#qSubject").value.trim(), t = $("#qMsg").value.trim();
    if (!n || !s || !t) { note.textContent = "Mohon lengkapi nama, subjek, dan pesan."; note.className = "err"; return; }
    note.textContent = "Membuka aplikasi email Anda…"; note.className = "";
    location.href = `mailto:${C.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(t + "\n\n— " + n)}`;
  });

  /* Teks peran berganti di hero */
  const rot = $("#roleRotator");
  if (rot && P.roles?.length) {
    rot.textContent = P.roles[0];
    if (!reduce && P.roles.length > 1) {
      let ri = 0;
      setInterval(() => {
        rot.classList.add("out");
        setTimeout(() => { ri = (ri + 1) % P.roles.length; rot.textContent = P.roles[ri]; rot.classList.remove("out"); }, 350);
      }, 2800);
    }
  }

  $$("[data-icon]").forEach(el => (el.outerHTML = icon(el.dataset.icon)));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Modal, lightbox, sertifikat ---------- */
  const modal = $("#modal"), body = $(".m-body", modal);
  let step = null;
  const open = () => { if (!modal.open) modal.showModal(); document.body.classList.add("locked"); };
  modal.addEventListener("close", () => { document.body.classList.remove("locked"); body.innerHTML = ""; step = null; });
  $(".m-close", modal).addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("keydown", e => {
    if (step && e.key === "ArrowLeft") step(-1);
    if (step && e.key === "ArrowRight") step(1);
  });
  const arrows = `<button class="m-nav prev" aria-label="Sebelumnya">${icon("chevron-left")}</button><button class="m-nav next" aria-label="Berikutnya">${icon("chevron-right")}</button>`;

  function slider(list, start, render) {
    let i = start;
    step = d => { i = (i + d + list.length) % list.length; draw(); };
    function draw() {
      const focused = document.activeElement?.classList.contains("prev") ? ".prev" : document.activeElement?.classList.contains("next") ? ".next" : null;
      body.innerHTML = render(list[i], i) + (list.length > 1 ? arrows : "");
      $(".prev", body)?.addEventListener("click", () => step(-1));
      $(".next", body)?.addEventListener("click", () => step(1));
      $(".zoomable", body)?.addEventListener("click", e => e.currentTarget.classList.toggle("zoomed"));
      if (focused) $(focused, body)?.focus();
    }
    draw(); open();
  }
  const photo = (src, alt) => `<div class="zoomable" title="Klik untuk zoom"><img src="${src}" alt="${alt}"></div>`;

  function lightbox(list, start) {
    modal.className = "light";
    slider(list, start, ([src, cap], i) => `${photo(src, cap)}<p class="cap" id="mTitle">${cap}<small>${i + 1} / ${list.length}</small></p>`);
  }
  function project(p) {
    modal.className = "proj";
    let cur = 0;
    const render = () => {
      body.innerHTML = `
        <div class="m-media">${p.images.length ? photo(p.images[cur][0], p.images[cur][1]) + `<p class="cap">${p.images[cur][1]}</p>` : `<div class="thumb">${thumb(p)}</div>`}
          ${p.images.length > 1 ? `<div class="thumbs">${p.images.map((m, i) => `<button data-i="${i}" aria-pressed="${i === cur}" aria-label="Foto ${i + 1}"><img src="${m[0]}" alt=""></button>`).join("")}</div>` : ""}</div>
        <div class="m-text"><span class="cat">${p.category}</span><h3 id="mTitle">${p.title}</h3><p>${p.summary}</p><ul class="m-list">${tags(p.details)}</ul><ul class="tags">${tags(p.tech)}</ul></div>`;
      $(".zoomable", body)?.addEventListener("click", e => e.currentTarget.classList.toggle("zoomed"));
      $$(".thumbs button", body).forEach(b => b.addEventListener("click", () => { cur = +b.dataset.i; render(); }));
    };
    step = p.images.length > 1 ? d => { cur = (cur + d + p.images.length) % p.images.length; render(); } : null;
    render(); open();
  }
  function certificate(start) {
    modal.className = "cert-m";
    slider(D.certificates, start, c => {
      const view = c.image ? photo(c.image, c.title)
        : c.drive ? `<iframe src="https://drive.google.com/file/d/${c.drive}/preview" title="Sertifikat ${c.title}" loading="lazy"></iframe>`
        : `<div class="no-file">${icon("award")}<p>File sertifikat belum dilampirkan.</p></div>`;
      return `${view}<div class="cert-info"><div><h3 id="mTitle">${c.title}</h3><p>${c.issuer} · ${c.date}</p></div>
        ${c.drive ? `<a class="btn primary" target="_blank" rel="noopener" href="https://drive.google.com/file/d/${c.drive}/view">Buka Sertifikat ${icon("external-link")}</a>` : ""}</div>`;
    });
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-project],[data-cert],[data-shot],[data-exp],[data-award]"); if (!t) return;
    const d = t.dataset;
    if (d.project) project(D.projects[d.project]);
    else if (d.cert) certificate(+d.cert);
    else if (d.shot) { const list = D.gallery.filter(g => g.src); lightbox(list.map(g => [g.src, g.caption]), list.indexOf(D.gallery[d.shot])); }
    else if (d.award) { const a = D.achievements[d.award]; lightbox(a.photos, 0); }
    else { const x = D.experience[d.exp]; lightbox(x.images, 0); }
  });

  /* ---------- Navigasi ---------- */
  const nav = $(".nav"), menu = $("#menu"), burger = $(".burger"), ind = $(".nav-ind");
  const links = $$("a", menu);
  const setMenu = v => { nav.classList.toggle("open", v); burger.setAttribute("aria-expanded", v); burger.innerHTML = icon(v ? "x" : "menu"); burger.setAttribute("aria-label", v ? "Tutup menu" : "Buka menu"); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  let active = null;
  const sections = links.map(a => $(a.getAttribute("href")));
  const parallax = $$("[data-parallax]");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 20);
    $(".progress i").style.transform = `scaleX(${max ? y / max : 0})`;
    let idx = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) idx = i; });
    if (y >= max - 4) idx = sections.length - 1;
    if (links[idx] !== active) {
      active?.removeAttribute("aria-current");
      active = links[idx]; active.setAttribute("aria-current", "true"); moveInd();
    }
    if (!reduce && innerWidth > 900 && y < innerHeight * 1.2)
      parallax.forEach(el => el.style.setProperty("--py", `${y * el.dataset.parallax}px`));
  }
  function moveInd() { if (active) { ind.style.width = active.offsetWidth + "px"; ind.style.transform = `translateX(${active.offsetLeft}px)`; } }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", () => { moveInd(); onScroll(); });
  document.fonts?.ready.then(moveInd);
  onScroll();

  /* ---------- Reveal saat scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; el.classList.add("in"); io.unobserve(el);
    $$("[data-count]", el).forEach(n => {
      if (reduce) return;
      const end = +n.dataset.count, t0 = performance.now();
      const tick = t => { const k = Math.min((t - t0) / 1200, 1); n.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }), { threshold: 0.08 });
  $$(".reveal").forEach(el => io.observe(el));
})();
