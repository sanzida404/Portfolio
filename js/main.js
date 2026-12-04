const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ICONS = {
  about:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0M4 4h1M19 4h1"/>',
  news:'<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>', projects:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 13h5"/>',
  experience:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5h6v2M4 12h16M10 12v2h4v-2"/>',
  research:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M8 10h5M10.5 7.5v5"/>',
  skills:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  achievements:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 13v5M8 20h8M9 18h6"/>',
  contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 19h16"/>', pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  view:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  linkedin:'<path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10"/>', github:'<path d="M9 19c-4 1-4-2-6-2m12 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 2.5 15 4a13 13 0 0 0-6 0C6.5 2.5 4.3 2.6 4.3 2.6a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.8 9.8c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 19v2"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.about}</svg>`;
const COLORS = [["#0e8aa6","#0a6a80"],["#0a6a80","#0e8aa6"],["#f2a07b","#0e8aa6"],["#1f1f23","#0e8aa6"]];
function placeholder(label, i) {
  const [a, b] = COLORS[i % COLORS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="400" y="265" font-family="sans-serif" font-size="34" fill="#fff" text-anchor="middle" opacity=".85">${esc(label).slice(0, 34)}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
// crossfading image slider, switches every 2 seconds
function slider(imgs, label, seed) {
  const box = document.createElement("div");
  box.className = "slider";
  const list = imgs.filter(Boolean);
  if (list.some(src => /\.mp4(?:$|\?)/i.test(src))) box.classList.add("lfr-gallery");
  const media = list.map((src, i) => {
    const isVideo = /\.mp4(?:$|\?)/i.test(src);
    const item = document.createElement(isVideo ? "video" : "img");
    item.className = isVideo ? "gallery-video" : "gallery-image";
    if (isVideo) {
      item.muted = true; item.defaultMuted = true; item.playsInline = true; item.preload = "metadata";
      item.setAttribute("aria-label", `${label} video, muted`);
      if (/lfr/i.test(src)) item.classList.add("lfr-crop");
    } else {
      item.alt = label; item.loading = "lazy";
      item.onerror = () => { item.onerror = null; item.src = placeholder(label, seed + i); };
    }
    item.src = src;
    box.appendChild(item);
    return item;
  });
  if (media.length) {
    let current = -1, timer;
    const show = index => {
      clearTimeout(timer);
      if (current >= 0) {
        media[current].classList.remove("on");
        if (media[current].tagName === "VIDEO") { media[current].pause(); try { media[current].currentTime = 0; } catch (_) {} }
      }
      current = index;
      const item = media[current];
      item.classList.add("on");
      if (item.tagName === "VIDEO") {
        try { item.currentTime = 0; } catch (_) { /* It will start at zero once metadata is ready. */ }
        const playback = item.play();
        if (playback && playback.catch) playback.catch(() => { item.controls = true; });
      } else if (media.length > 1) timer = setTimeout(() => show((current + 1) % media.length), 2200);
    };
    media.forEach((item, i) => { if (item.tagName === "VIDEO") item.addEventListener("ended", () => { if (current === i) show((current + 1) % media.length); }); });
    show(0);
  }
  return box;
}
function card(parent, bodyHTML, imgs, label, seed, cls = "", reveal = true) {
  const c = document.createElement("article");
  c.className = `card${reveal ? " rv" : ""}${cls ? ` ${cls}` : ""}`;
  if (imgs) c.appendChild(slider(imgs, label, seed));
  const b = document.createElement("div");
  b.className = "body"; b.innerHTML = bodyHTML;
  c.appendChild(b); parent.appendChild(c);
}
const btn = (href, t) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${t}</a>` : "";

// nav + hero
const themeButton = `<button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark theme" title="Switch to dark theme" aria-pressed="false"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg></button>`;
$("links").innerHTML = D.nav.map(([n,id]) => `<a href="#${id}">${icon(id)}<span>${n}</span></a>`).join("") + themeButton;
$("links").addEventListener("click", () => $("nav").classList.remove("open"));
const themeToggle = $("themeToggle");
function setTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} theme`);
  themeToggle.title = `Switch to ${dark ? "light" : "dark"} theme`;
  themeToggle.innerHTML = dark
    ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>';
  try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch (_) { /* Theme still works when storage is unavailable. */ }
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("portfolio-theme") || "light"; } catch (_) { /* Keep the default light theme. */ }
setTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
$("keypoints").innerHTML = D.keypoints.map(k => `<span>${esc(k)}</span>`).join("");
$("education").innerHTML = `<h3>${icon('about')}Education</h3>${D.education.map(e => `<article><div><b>${esc(e.degree)}</b><small>${esc(e.school)}</small></div><div class="edu-meta"><span>${esc(e.year)}</span><strong>${esc(e.result)}</strong></div></article>`).join('')}`;
$("yr").textContent = new Date().getFullYear();
document.querySelectorAll('h2').forEach(h => { const id=h.closest('section').id; h.dataset.icon=id; h.innerHTML=`${icon(id)}<span>${h.textContent}</span>`; });
document.querySelectorAll('.info [data-icon], .btn [data-icon]').forEach(el => { el.outerHTML=icon(el.dataset.icon); });

// Hero intro: line stays visible, content reveals, then the summary types in.
const introParts = document.querySelectorAll(".hero-text > .hi, .hero-text > h1, .hero-text > .chips, .hero-text > .objective, .hero-text > .btns, .hero-text > .info");
introParts.forEach(el => {
  el.classList.add("intro-reveal");
  el.style.setProperty("--reveal-delay", "2s");
});
const portrait = document.querySelector(".hero-photo .photo");
if (portrait) portrait.classList.add("portrait-enter");
$("typed").textContent = D.objective;

// sections
// Keep D.news in chronological order; append new items at the end so they appear first here.
[...D.news].reverse().forEach(n => { const d = document.createElement("div"); d.className = "news"; d.innerHTML = `<small>${esc(n.date)}</small><h4>${esc(n.title)}</h4><p>${esc(n.text)}</p>`; $("newslist").appendChild(d); });
D.projects.forEach((p, i) => card($("projectlist"), `<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div><div class="links">${btn(p.live, "Live Demo")}${btn(p.github, "GitHub")}</div>`, p.imgs, p.title, i));
D.experience.forEach((e, i) => card($("explist"), `<h3>${esc(e.role)}</h3><div class="sub">${esc(e.org)}</div><div class="date">${esc(e.date)}</div><ul>${e.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`, e.imgs, e.org, i, "", e.animate !== false));
D.research.filter(r => r.show !== false).forEach(r => card($("reslist"), `<span class="badge">${esc(r.status)}</span><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>`));
D.skills.forEach(s => card($("skilllist"), `<h3>${esc(s[0])}</h3><div class="tags">${s[1].map(t => `<span>${esc(t)}</span>`).join("")}</div>`, null, "", 0, "skills"));
D.achievements.forEach((a, i) => card($("achlist"), `<span class="rank">${esc(a.rank)}</span><h3>${esc(a.title)}</h3><div class="sub">${esc(a.org)}</div><p>${esc(a.text)}</p>`, a.imgs, a.title, i, "", a.animate !== false));
D.contact.forEach(c => { const a = document.createElement("a"); a.className = "card rv"; a.href = c.href; if(!c.href.startsWith('mailto:')){a.target='_blank';a.rel='noopener';} a.innerHTML = `${icon(c.label.toLowerCase())}<h3>${c.label}</h3><span>${c.value}</span>`; $("contactlist").appendChild(a); });

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));
