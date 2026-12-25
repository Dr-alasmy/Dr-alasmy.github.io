(() => {
"use strict";
const T = {
ar: {allP:"عرض جميع الباحثين",skip:"انتقل إلى الأبحاث",ctaExplore:"تصفّح الأبحاث",ctaPeople:"الباحثون",scanCap:"كل نقطة بحث منشور. الحلقات سنوات النشر من الأقدم في المركز، وحجم النقطة بعدد الاستشهادات.",
years:"السنوات",person:"الباحث",quart:"تصنيف المجلة",type:"النوع",reset:"إلغاء التصفية",all:"الكل",
hTrend:"النشر عبر السنوات",mP:"الأبحاث",mC:"الاستشهادات",hQ:"تصنيف المجلات",qNote:"أعلى تصنيف للمجلة في SCImago في سنة النشر. أبحاث 2026 مصنفة ببيانات 2025. «غير مصنف» يشمل الكتب والمجلات خارج التصنيف.",
hTopics:"مجالات البحث",topicsSub:"عدد الأبحاث في كل مجال وسنة. قد يقع البحث الواحد في أكثر من مجال. اضغط خلية لعرض أبحاثها.",hTop:"الأبحاث الأكثر استشهاداً",
hPeople:"الباحثون",sP:"الأكثر نشراً",sC:"الأكثر استشهاداً",sN:"أبجدياً",hNet:"شبكة التعاون داخل القسم",netSub:"يربط الخط بين باحثَين اشتركا في بحث أو أكثر، ويزداد سمكه بعدد الأبحاث المشتركة. اضغط اسماً لفتح ملفه.",
hCollab:"التعاون الخارجي",hCountry:"الدول المشاركة",hInst:"أبرز الجهات المشاركة",hExplore:"جميع الأبحاث",csv:"تنزيل Excel (CSV)",bib:"تنزيل BibTeX",search:"ابحث بالعنوان أو المؤلف أو المجلة أو DOI",
soNew:"الأحدث أولاً",soOld:"الأقدم أولاً",soC:"الأكثر استشهاداً",more:"عرض المزيد",hMethod:"كيف أُعد هذا الحصر",
kP:"الأبحاث المنشورة",kC:"الاستشهادات",kH:"معامل h للقسم",kR:"الباحثون بانتماء القسم",kQ:"في مجلات Q1 وQ2 من المصنّف",kI:"بمشاركة دولية",
nq:"غير مصنف",cites:"استشهاد",papers:"الأبحاث",h:"معامل h",share:"استشهاد لكل بحث",oa:"وصول حر",rt:"بحث مسحوب",copy:"نسخ التوثيق",copied:"تم النسخ",
nav:{trend:"الاتجاهات",topics:"المجالات",people:"الباحثون",network:"التعاون",explore:"الأبحاث",method:"المنهجية"},
ty:{article:"مقالة",review:"مراجعة","book-chapter":"فصل كتاب",preprint:"نسخة أولية","conference-abstract":"ملخص مؤتمر","conference-paper":"ورقة مؤتمر",editorial:"افتتاحية",book:"كتاب",letter:"رسالة"},
with:"أبرز المشاركين من القسم",his:"الأبحاث",filterBy:"عرض أبحاثه في القائمة",none:"لا توجد أبحاث بهذه التصفية.",updated:"آخر تحديث للبيانات",close:"إغلاق",lang:"English",
others:n=>`باحثون وطلاب ومشاركون آخرون بانتماء القسم (${n})`,count:(n,t)=>`${fmt(n)} من ${fmt(t)}`,h1:"أبحاث قسم العلوم الإشعاعية",
lead:(p,a,b,r)=>`سجل تفاعلي يضم <b>${plP(p)}</b> نُشرت بين ${a} و${b} بانتماء القسم، وشارك فيها <b>${plR(r)}</b> من أعضائه وطلابه.`,
centre:"بحث منشور",shared:"أبحاث مشتركة",
method:[["ما الذي يُحتسب","يُحتسب البحث إذا كتب أحد مؤلفيه في البحث نفسه انتماءه إلى القسم في جامعة نجران. ولا تدخل أبحاث الباحث المنشورة بانتماء جامعة أخرى قبل التحاقه بالقسم أو بعده."],["المصادر","OpenAlex وPubMed وEurope PMC وCrossref، مع دمج السجلات المكررة. قد تغيب أبحاث غير مفهرسة في هذه القواعد، ومنها بعض المجلات العربية والمؤتمرات المحلية."],["الاستشهادات","من OpenAlex وCrossref وEurope PMC، وتختلف عن أرقام Scopus وGoogle Scholar."],["الأبحاث المسحوبة","تظهر في القائمة بعلامة واضحة، ولا تدخل في الأعداد ولا الاستشهادات ولا الرسوم."],["الباحثون","الأسماء كما وردت في الأبحاث، وتشمل من عمل أو درس في القسم سابقاً. وليست قائمة رسمية بأعضاء هيئة التدريس الحاليين."],["ما لا يدخل في الحصر","قسم الأشعة بكلية الطب، ووحدة الوقاية الإشعاعية بالجامعة، ما لم يشارك باحث من القسم."]]},
en: {allP:"Show all researchers",skip:"Skip to publications",ctaExplore:"Browse publications",ctaPeople:"Researchers",scanCap:"Every dot is a published paper. Rings are years, oldest at the centre; dot size shows citations.",
years:"Years",person:"Researcher",quart:"Journal quartile",type:"Type",reset:"Clear filters",all:"All",
hTrend:"Publishing over the years",mP:"Papers",mC:"Citations",hQ:"Journal quartiles",qNote:"Best SCImago quartile of the journal in the year of publication. Papers from 2026 use the 2025 ranking. “Unranked” includes books and journals outside SCImago.",
hTopics:"Research areas",topicsSub:"Papers per area and year. One paper can belong to several areas. Select a cell to list its papers.",hTop:"Most cited papers",
hPeople:"Researchers",sP:"Most papers",sC:"Most cited",sN:"A to Z",hNet:"Collaboration inside the department",netSub:"A line joins two researchers who wrote a paper together; it thickens with each shared paper. Select a name to open the profile.",
hCollab:"Outside collaboration",hCountry:"Partner countries",hInst:"Leading partner institutions",hExplore:"All publications",csv:"Download Excel (CSV)",bib:"Download BibTeX",search:"Search title, author, journal or DOI",
soNew:"Newest first",soOld:"Oldest first",soC:"Most cited",more:"Show more",hMethod:"How this record was made",
kP:"published papers",kC:"citations",kH:"department h-index",kR:"researchers with the department affiliation",kQ:"of ranked papers in Q1 or Q2 journals",kI:"with international co-authors",
nq:"Unranked",cites:"citations",papers:"papers",h:"h-index",share:"citations per paper",oa:"Open access",rt:"Retracted",copy:"Copy citation",copied:"Copied",
nav:{trend:"Trends",topics:"Areas",people:"Researchers",network:"Collaboration",explore:"Publications",method:"Method"},
ty:{article:"Article",review:"Review","book-chapter":"Book chapter",preprint:"Preprint","conference-abstract":"Conference abstract","conference-paper":"Conference paper",editorial:"Editorial",book:"Book",letter:"Letter"},
with:"Main co-authors in the department",his:"Publications",filterBy:"Show these papers in the list",none:"No papers match these filters.",updated:"Data updated",close:"Close",lang:"العربية",
others:n=>`Other researchers, students and contributors with the department affiliation (${n})`,count:(n,t)=>`${fmt(n)} of ${fmt(t)}`,h1:"Research of the Department of Radiological Sciences",
lead:(p,a,b,r)=>`An interactive record of <b>${fmt(p)} papers</b> published between ${a} and ${b} under the department’s affiliation by <b>${fmt(r)} of its staff and students</b>.`,
centre:"papers",shared:"shared papers",
method:[["What counts","A paper counts when at least one author gives the department at Najran University as an affiliation on the paper itself. Papers a researcher published under another university, before or after joining, are not included."],["Sources","OpenAlex, PubMed, Europe PMC and Crossref, with duplicate records merged. Papers that none of them index can be missing, including some Arabic journals and local conferences."],["Citations","Taken from OpenAlex, Crossref and Europe PMC. They differ from Scopus and Google Scholar."],["Retracted papers","Listed with a clear mark, and left out of every count, citation total and chart."],["Researchers","Names as printed on the papers, including people who worked or studied in the department earlier. This is not an official list of current faculty."],["Not included","Radiology in the College of Medicine and the university’s Radiation Protection Unit, unless a department researcher took part."]]}
};
const $ = s => document.querySelector(s), fmt = n => Number(n).toLocaleString("en-US");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, one, two, few, many) => { const m = n % 100; return n === 1 ? one : n === 2 ? two : m >= 3 && m <= 10 ? `${fmt(n)} ${few}` : m >= 11 ? `${fmt(n)} ${many}` : `${fmt(n)} ${one.split(" ")[0]}`; };
const plP = n => lang === "en" ? `${fmt(n)} ${n === 1 ? "paper" : "papers"}` : plural(n, "بحث واحد", "بحثان", "أبحاث", "بحثاً");
const plR = n => lang === "en" ? `${fmt(n)} researchers` : plural(n, "باحث واحد", "باحثان", "باحثين", "باحثاً");
const plC = n => lang === "en" ? `${fmt(n)} ${n === 1 ? "citation" : "citations"}` : n === 0 ? "بلا استشهادات" : plural(n, "استشهاد واحد", "استشهادان", "استشهادات", "استشهاداً");
const url = new URLSearchParams(location.search);
let lang = url.get("lang") === "en" ? "en" : "ar", D, P, Y0, Y1, metric = "p", psort = "p", allPeople = false, shown = 20, F;
const t = k => T[lang][k];
const name = id => { const p = D.people[id]; return (lang === "ar" && p.ar) || p.en; };
const h = ps => ps.map(p => p.c).sort((a, b) => b - a).filter((c, i) => c > i).length;
const sum = ps => ps.reduce((s, p) => s + p.c, 0);
const tally = (ps, f) => { const m = new Map(); ps.forEach(p => new Set(f(p)).forEach(k => m.set(k, (m.get(k) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1]); };
const link = p => p.doi ? "https://doi.org/" + p.doi : p.u || (p.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/` : "https://openalex.org/" + p.o);
const topicName = id => D.topics.find(x => x.id === id)[lang];
const fresh = () => ({y1: Y0, y2: Y1, tp: "", m: "", q: "", ty: "", s: ""});
const pass = (p, skip) => (skip === "y" || (p.y >= F.y1 && p.y <= F.y2)) && (skip === "tp" || !F.tp || p.tp.includes(F.tp)) && (!F.m || p.m.includes(F.m)) &&
  (skip === "q" || !F.q || String(p.q || "n") === F.q) && (!F.ty || p.ty === F.ty);
const sel = skip => P.filter(p => !p.r && pass(p, skip));

/* tooltip */
const tip = $("#tip");
function hint(el, html) {
  const show = e => { tip.innerHTML = html(); tip.hidden = false; const r = el.getBoundingClientRect(), w = tip.offsetWidth, H = tip.offsetHeight;
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)) + "px"; tip.style.top = (y - H - 16 < 8 ? y + 22 : y - H - 16) + "px"; };
  el.addEventListener("pointermove", show); el.addEventListener("focus", show);
  ["pointerleave", "blur", "click"].forEach(v => el.addEventListener(v, () => tip.hidden = true));
}
const paperTip = p => `<b dir="ltr">${esc(p.t)}</b><span>${p.y} · <bdi>${esc(p.v || "")}</bdi> · ${plC(p.c)}</span>`;

/* the scan: one dot per paper, one ring per year */
const NS = "http://www.w3.org/2000/svg", mk = (n, a, par) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); par && par.append(e); return e; };
let dots = [];
function drawScan() {
  const s = mk("svg", {viewBox: "0 0 600 600", role: "group"}); s.setAttribute("aria-label", t("scanCap"));
  const g = mk("linearGradient", {id: "bm", x1: 0, x2: 1}, mk("defs", {}, s)); mk("stop", {offset: 0, "stop-color": "#8fc3e0", "stop-opacity": 0}, g); mk("stop", {offset: 1, "stop-color": "#8fc3e0", "stop-opacity": .38}, g);
  const ys = [...new Set(P.map(p => p.y))].sort(), R = y => 76 + ys.indexOf(y) * (212 / Math.max(1, ys.length - 1));
  ys.forEach(y => mk("circle", {class: "ring", cx: 300, cy: 300, r: R(y)}, s));
  mk("path", {class: "beam", d: "M300 300 L300 6 A294 294 0 0 0 153 45.4 Z", fill: "url(#bm)"}, s);
  dots = [];
  ys.forEach(y => { const ps = P.filter(p => p.y === y && !p.r).reverse(), n = ps.length, gap = .16;
    ps.forEach((p, i) => { const a = -Math.PI / 2 + gap + (2 * Math.PI - 2 * gap) * ((i + .5) / n) , r = R(y);
      const c = mk("circle", {class: "dot", cx: (300 + r * Math.cos(a)).toFixed(1), cy: (300 + r * Math.sin(a)).toFixed(1), r: (2.6 + Math.sqrt(p.c) * .72).toFixed(1), tabindex: -1}, s);
      c.addEventListener("click", () => open(link(p), "_blank", "noopener")); hint(c, () => paperTip(p)); dots.push([c, p]); }); });
  ys.filter(y => y >= ys[ys.length - 1] - 8 && (ys[ys.length - 1] - y) % 2 === 0 || y === ys[0]).forEach(y => { mk("text", {class: "ylab", x: 300, y: 303.5 - R(y)}, s).textContent = y; });
  mk("text", {class: "cn", x: 300, y: 308, id: "cn"}, s); mk("text", {class: "cl", x: 300, y: 332, id: "cl"}, s);
  $("#scan").replaceChildren(s);
}
function paintScan() {
  const S = new Set(sel("tp")), on = sel(); $("#scan svg").classList.toggle("has-sel", !!F.tp);
  dots.forEach(([c, p]) => { c.classList.toggle("off", !S.has(p)); c.classList.toggle("on", !!F.tp && p.tp.includes(F.tp)); });
  $("#cn").textContent = fmt(on.length); $("#cl").textContent = F.tp ? topicName(F.tp) : t("centre");
}

function setF(o, go) { Object.assign(F, o); shown = 20; render(); if (go) $(go).scrollIntoView(); }
function cols(el, ps, val, click) {
  el.replaceChildren(); const ys = []; for (let y = Y0; y <= Y1; y++) ys.push(y);
  const v = ys.map(y => val(ps.filter(p => p.y === y))), mx = Math.max(1, ...v);
  ys.forEach((y, i) => { const b = document.createElement(click ? "button" : "div"); b.className = "col" + (click && (y < F.y1 || y > F.y2) ? " dim" : "");
    b.innerHTML = `<b>${v[i] ? fmt(v[i]) : ""}</b><i style="height:${v[i] / mx * 84}%"></i><em><span class="yy">${String(y).slice(0, 2)}</span>${String(y).slice(2)}</em>`;
    if (click) { b.type = "button"; b.setAttribute("aria-label", `${y}: ${v[i]}`); b.onclick = () => click(y);
      hint(b, () => { const q = ps.filter(p => p.y === y); return `<b>${y}</b><span>${plP(q.length)} · ${plC(sum(q))}</span>`; }); } el.append(b); });
}
function seg(el, opts, cur, cb) { el.replaceChildren(...opts.map(([k, l]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = l; b.setAttribute("aria-pressed", k === cur); b.onclick = () => cb(k); return b; })); }
function options(el, list, v) { el.innerHTML = list.map(([k, l]) => `<option value="${esc(k)}">${esc(l)}</option>`).join(""); el.value = v; }

function render() {
  const ps = sel(), changed = F.y1 !== Y0 || F.y2 !== Y1 || F.tp || F.m || F.q || F.ty;
  paintScan();
  $("#reset").hidden = !changed; $("#yr").textContent = `${F.y1} – ${F.y2}`; $("#y1").value = F.y1; $("#y2").value = F.y2;
  const w = Y1 - Y0 || 1; $("#fill").style.left = (F.y1 - Y0) / w * 100 + "%"; $("#fill").style.right = (Y1 - F.y2) / w * 100 + "%";
  $("#fperson").value = F.m; $("#fq").value = F.q; $("#fty").value = F.ty;
  const tc = new Map(tally(sel("tp"), p => p.tp));
  $("#topicbar").replaceChildren(...D.topics.map(x => { const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.setAttribute("aria-pressed", F.tp === x.id); b.innerHTML = `${esc(x[lang])}<small>${tc.get(x.id) || 0}</small>`; b.onclick = () => setF({tp: F.tp === x.id ? "" : x.id}); return b; }));
  const rk = ps.filter(p => p.q), pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "–", ic = ps.filter(p => Object.values(p.i || {}).some(c => c && c !== "SA"));
  $("#kpis").innerHTML = [[fmt(ps.length), "kP"], [fmt(sum(ps)), "kC"], [h(ps), "kH"], [new Set(ps.flatMap(p => p.m)).size, "kR"], [pc(rk.filter(p => p.q < 3).length, rk.length), "kQ"], [pc(ic.length, ps.length), "kI"]].map(([v, k]) => `<div class="kpi"><b>${v}</b><span>${t(k)}</span></div>`).join("");
  seg($("#metric"), [["p", t("mP")], ["c", t("mC")]], metric, k => { metric = k; render(); });
  cols($("#cols"), sel("y"), metric === "p" ? a => a.length : sum, y => setF(F.y1 === y && F.y2 === y ? {y1: Y0, y2: Y1} : {y1: y, y2: y}));
  const qp = sel("q"), qv = ["1", "2", "3", "4", "n"].map(k => [k, qp.filter(p => String(p.q || "n") === k).length]), qm = Math.max(1, ...qv.map(x => x[1]));
  $("#quart").replaceChildren(...qv.map(([k, n]) => { const b = document.createElement("button"); b.type = "button"; b.className = "qrow"; b.style.opacity = F.q && F.q !== k ? .4 : 1; b.innerHTML = `<span>${k === "n" ? t("nq") : "Q" + k}</span><span class="t"><i style="width:${n / qm * 100}%;background:var(--q${k})"></i></span><span><b>${n}</b><small>${pc(n, qp.length)}</small></span>`; b.onclick = () => setF({q: F.q === k ? "" : k}); return b; }));
  heat(); 
  $("#toplist").innerHTML = [...ps].sort((a, b) => b.c - a.c).slice(0, 5).map(p => `<li><div class="n">${fmt(p.c)}<small>${t("cites")}</small></div><div><a class="tt" href="${esc(link(p))}" target="_blank" rel="noopener">${esc(p.t)}</a><div class="mt">${authors(p)}. ${esc(p.v || "")}, ${p.y}</div></div></li>`).join("") || `<li class="empty">${t("none")}</li>`;
  people(ps); network(ps);
  const bars = (el, l) => { const m = l.length ? l[0][1] : 1; el.innerHTML = l.map(([k, n]) => `<div class="brow"><span title="${esc(k)}"><bdi>${esc(k)}</bdi></span><i style="width:${n / m * 100}%"></i><b>${n}</b></div>`).join("") || `<p class="empty">${t("none")}</p>`; };
  const dn = new Intl.DisplayNames([lang], {type: "region"});
  bars($("#countries"), tally(ps, p => Object.values(p.i || {}).filter(c => c && c !== "SA")).slice(0, 12).map(([k, n]) => [dn.of(k), n]));
  bars($("#insts"), tally(ps, p => Object.keys(p.i || {}).filter(k => !/najran/i.test(k))).slice(0, 12));
  list(); save();
}
function heat() {
  const all = P.filter(p => !p.r && (!F.m || p.m.includes(F.m)) && (!F.q || String(p.q || "n") === F.q) && (!F.ty || p.ty === F.ty));
  const ys = []; for (let y = Math.max(Y0, Y1 - (innerWidth < 620 ? 4 : 9)); y <= Y1; y++) ys.push(y);
  const n = (tp, y) => all.filter(p => p.y === y && p.tp.includes(tp)).length, rows = D.topics.map(x => [x, ys.map(y => n(x.id, y))]).sort((a, b) => b[1].reduce((s, v) => s + v, 0) - a[1].reduce((s, v) => s + v, 0));
  const mx = Math.max(1, ...rows.flatMap(r => r[1])), el = $("#heat"); el.style.gridTemplateColumns = `auto repeat(${ys.length},1fr)`; el.replaceChildren();
  const add = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (tag === "button") e.type = "button"; el.append(e); return e; };
  rows.forEach(([x, v]) => { const l = add("button", "rl", esc(x[lang])); l.setAttribute("aria-pressed", F.tp === x.id); l.onclick = () => setF({tp: F.tp === x.id ? "" : x.id});
    v.forEach((c, i) => { const b = add("button", "cell", c || ""), a = c ? .14 + .86 * c / mx : 0; b.style.background = c ? a < .55 ? `color-mix(in oklab,#0b72a8 ${Math.round(a / .55 * 100)}%,#e3f0f8)` : `color-mix(in oklab,#07364f ${Math.round((a - .55) / .45 * 100)}%,#0b72a8)` : "#ecf0f2"; b.style.color = a > .4 ? "#fff" : "#0f222e"; b.disabled = !c; b.setAttribute("aria-label", `${x[lang]} ${ys[i]}: ${c}`);
      if (c) { b.onclick = () => setF({tp: x.id, y1: ys[i], y2: ys[i]}, "#explore"); hint(b, () => `<b>${esc(x[lang])}، ${ys[i]}</b><span>${plP(c)}</span>`.replace("،", lang === "en" ? "," : "،")); } }); });
  add("span", "hd", ""); ys.forEach(y => add("span", "hd", y));
}
const spark = ps => { const n = 10, v = Array.from({length: n}, (_, i) => ps.filter(p => p.y === Y1 - n + 1 + i).length), m = Math.max(1, ...v), rtl = lang === "ar"; return `<svg viewBox="0 0 84 24" aria-hidden="true">${v.map((c, i) => `<rect class="spark" x="${(rtl ? n - 1 - i : i) * 8.4 + 1}" width="6.4" rx="1.5" y="${24 - Math.max(1, c / m * 24)}" height="${Math.max(1, c / m * 24)}" opacity="${c ? 1 : .25}"/>`).join("")}</svg>`; };
function people(ps) {
  const rows = tally(ps, p => p.m).map(([id, n]) => { const q = ps.filter(p => p.m.includes(id)); return {id, n, q, c: sum(q)}; });
  const main = rows.filter(r => D.people[r.id].listed || r.n > 1), rest = rows.filter(r => !main.includes(r));
  main.sort(psort === "c" ? (a, b) => b.c - a.c : psort === "n" ? (a, b) => name(a.id).localeCompare(name(b.id), lang) : (a, b) => b.n - a.n || b.c - a.c);
  seg($("#psort"), [["p", t("sP")], ["c", t("sC")], ["n", t("sN")]], psort, k => { psort = k; people(sel()); });
  const few = !allPeople && main.length > 12; $("#pmore").hidden = !few; $("#pmore").textContent = `${t("allP")} (${main.length})`; $("#pmore").onclick = () => { allPeople = true; people(sel()); };
  $("#plist").replaceChildren(...(few ? main.slice(0, 12) : main).map(r => { const b = document.createElement("button"); b.type = "button"; b.className = "pc"; b.innerHTML = `<span class="nm"><bdi>${esc(name(r.id))}</bdi></span><span class="big">${r.n}</span><span class="st">${D.people[r.id].rank ? esc(D.people[r.id].rank) + "<br>" : ""}${plC(r.c)}<br>${t("h")} ${h(r.q)}</span>${spark(r.q)}`; b.onclick = () => profile(r.id); return b; }));
  $(".others").hidden = !rest.length; $("#oth").textContent = T[lang].others(rest.length); $("#othlist").textContent = rest.map(r => name(r.id)).sort().join(" · ");
}
function profile(id) {
  const ps = P.filter(p => p.m.includes(id)), ok = ps.filter(p => !p.r), co = tally(ok, p => p.m.filter(m => m !== id)).slice(0, 8);
  $("#profile").innerHTML = `<h2><bdi>${esc(name(id))}</bdi></h2><p class="sub">${esc(D.people[id].rank || D.site.department[lang])}</p>
  <div class="pk">${[[ok.length, t("papers")], [fmt(sum(ok)), t("cites")], [h(ok), t("h")], [ok.length ? (sum(ok) / ok.length).toFixed(1) : 0, t("share")]].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
  <div class="cols" id="pcols"></div><div class="tags" style="margin-top:20px">${tally(ok, p => p.tp).slice(0, 6).map(([k, n]) => `<span>${esc(topicName(k))} ${n}</span>`).join("")}</div>
  ${co.length ? `<h3>${t("with")}</h3><div class="tags" id="co">${co.map(([k, n]) => `<button type="button" data-id="${esc(k)}"><bdi>${esc(name(k))}</bdi> ${n}</button>`).join("")}</div>` : ""}
  <h3>${t("his")}</h3><ul>${ps.map(p => `<li><a class="tt" href="${esc(link(p))}" target="_blank" rel="noopener">${esc(p.t)}</a><div class="mt">${esc(p.v || "")}, ${p.y}${p.r ? ` · <b>${t("rt")}</b>` : ""}</div></li>`).join("")}</ul><button type="button" class="pbtn">${t("filterBy")}</button>`;
  cols($("#pcols"), ok, a => a.length);
  $("#profile").querySelectorAll("[data-id]").forEach(b => b.onclick = () => profile(b.dataset.id));
  $(".pbtn").onclick = () => { $("#drawer").close(); setF({...fresh(), m: id}, "#explore"); };
  if (!$("#drawer").open) $("#drawer").showModal(); $("#drawer").scrollTop = 0; $("#close").focus();
}
function network(ps) {
  const W = 1200, H = 620, cnt = new Map(tally(ps, p => p.m)), ids = [...cnt.keys()].filter(k => D.people[k].listed || cnt.get(k) > 1), E = new Map();
  ps.forEach(p => { const m = p.m.filter(x => ids.includes(x)).sort(); m.forEach((a, i) => m.slice(i + 1).forEach(b => E.set(a + "|" + b, (E.get(a + "|" + b) || 0) + 1))); });
  const ed = [...E].map(([k, w]) => [...k.split("|"), w]), linked = new Set(ed.flatMap(e => [e[0], e[1]])), N = ids.filter(i => linked.has(i)).map((id, i, a) => { const g = i * 2.39996, r = 60 + 190 * Math.sqrt(i / a.length); return {id, x: W / 2 + r * 1.7 * Math.cos(g), y: H / 2 + r * Math.sin(g), r: 6 + Math.sqrt(cnt.get(id)) * 3.4}; });
  if (!N.length) { $("#net").innerHTML = `<p class="empty">${t("none")}</p>`; return; }
  const by = Object.fromEntries(N.map(n => [n.id, n]));
  const wid = n => Math.max(n.r * 2, name(n.id).length * 7.2) + 14;
  for (let s = 0; s < 500; s++) { const k = 1 - s / 500; N.forEach(a => { a.fx = (W / 2 - a.x) * .004; a.fy = (H / 2 - a.y) * .012; });
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j], dx = a.x - b.x || .1, dy = a.y - b.y || .1, d = Math.hypot(dx, dy), f = 5200 / d; a.fx += dx / d * f * .12; a.fy += dy / d * f * .09; b.fx -= dx / d * f * .12; b.fy -= dy / d * f * .09; }
    ed.forEach(([p, q, w]) => { const a = by[p], b = by[q], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - 190) * .006 * Math.min(2.4, Math.sqrt(w)); a.fx += dx / d * f; a.fy += dy / d * f; b.fx -= dx / d * f; b.fy -= dy / d * f; });
    N.forEach(a => { a.x += Math.max(-20, Math.min(20, a.fx)) * k; a.y += Math.max(-20, Math.min(20, a.fy)) * k; });
    /* keep circles and their name labels apart */
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j], ox = (wid(a) + wid(b)) / 2 - Math.abs(a.x - b.x), oy = a.r + b.r + 26 - Math.abs(a.y - b.y + (a.r - b.r) * 0); if (ox > 0 && oy > 0) { if (oy < ox) { const u = (a.y < b.y ? -1 : 1) * oy / 2; a.y += u; b.y -= u; } else { const u = (a.x < b.x ? -1 : 1) * ox / 2; a.x += u; b.x -= u; } } }
    N.forEach(a => { a.x = Math.max(75, Math.min(W - 75, a.x)); a.y = Math.max(a.r + 4, Math.min(H - a.r - 24, a.y)); }); }
  const s = mk("svg", {viewBox: `0 0 ${W} ${H}`}); s.setAttribute("aria-label", t("hNet"));
  const el = ed.map(([a, b, w]) => [mk("line", {class: "edge", x1: by[a].x, y1: by[a].y, x2: by[b].x, y2: by[b].y, "stroke-width": Math.min(10, .8 + w * .7), "stroke-opacity": .3 + Math.min(.5, w * .05)}, s), a, b, w]);
  const ng = N.map(n => { const g = mk("g", {class: "node" + (F.m === n.id ? " sel" : ""), tabindex: 0, role: "button"}, s); g.setAttribute("aria-label", name(n.id)); mk("circle", {cx: n.x, cy: n.y, r: n.r}, g); mk("text", {x: n.x, y: n.y + n.r + 15}, g).textContent = name(n.id); return [g, n.id]; });
  ng.forEach(([g, id]) => { const near = new Set([id, ...ed.flatMap(e => e[0] === id ? [e[1]] : e[1] === id ? [e[0]] : [])]);
    const on = () => { ng.forEach(([x, i]) => x.classList.toggle("fade", !near.has(i))); el.forEach(([l, a, b]) => l.classList.toggle("fade", a !== id && b !== id)); }, off = () => s.querySelectorAll(".fade").forEach(x => x.classList.remove("fade"));
    g.addEventListener("pointerenter", on); g.addEventListener("pointerleave", off); g.addEventListener("focus", on); g.addEventListener("blur", off);
    g.addEventListener("click", () => profile(id)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); profile(id); } });
    hint(g, () => { const top = ed.filter(e => e[0] === id || e[1] === id).sort((a, b) => b[2] - a[2])[0]; return `<b><bdi>${esc(name(id))}</bdi></b><span>${plP(cnt.get(id))}${top ? ` · <bdi>${esc(name(top[0] === id ? top[1] : top[0]))}</bdi>: ${top[2]} ${t("shared")}` : ""}</span>`; }); });
  $("#net").replaceChildren(s);
}
const authors = p => { const a = p.a || [], show = a.length > 9 ? a.filter((x, i) => i < 6 || x[1]) : a; return show.map(x => x[1] ? `<b>${esc(x[0])}</b>` : esc(x[0])).join(", ") + (show.length < a.length ? " et al" : ""); };
const cite = p => `${(p.a || []).map(x => x[0]).join(", ")} (${p.y}). ${p.t}. ${p.v || ""}${p.vol ? ", " + p.vol : ""}${p.iss ? `(${p.iss})` : ""}${p.pp ? ", " + p.pp : ""}. ${link(p)}`;
function found() {
  const w = F.s.toLowerCase().split(/\s+/).filter(Boolean), so = $("#sort").value;
  const l = P.filter(p => pass(p) && (!w.length || (p._s ||= [p.t, p.v, p.doi, p.y, ...(p.a || []).map(a => a[0]), ...p.m.map(m => D.people[m].en + " " + (D.people[m].ar || "")), ...p.tp.flatMap(x => { const o = D.topics.find(z => z.id === x); return [o.ar, o.en]; })].join(" ").toLowerCase()) && w.every(x => p._s.includes(x))));
  return so === "c" ? l.sort((a, b) => b.c - a.c) : so === "o" ? l.reverse() : l;
}
function list() {
  const l = found(); $("#count").textContent = T[lang].count(l.length, P.length); $("#more").hidden = l.length <= shown; $("#more").textContent = t("more");
  $("#pubs").innerHTML = l.slice(0, shown).map(p => `<li><span class="y">${p.y}</span><div><a class="tt" href="${esc(link(p))}" target="_blank" rel="noopener">${esc(p.t)}</a><div class="mt">${authors(p)}</div><div class="mt"><i>${esc(p.v || "")}</i></div>
  <div class="tags">${p.r ? `<span class="rt">${t("rt")}</span>` : ""}${p.q ? `<span class="q" style="background:var(--q${p.q});${p.q > 2 ? "color:#0f222e" : ""}">Q${p.q}</span>` : ""}<span>${t("ty")[p.ty] || esc(p.ty)}</span>${p.oa ? `<span class="oa">${t("oa")}</span>` : ""}${p.tp.map(x => `<button type="button" data-tp="${x}">${esc(topicName(x))}</button>`).join("")}<button type="button" class="act" data-c="${P.indexOf(p)}">${t("copy")}</button></div></div><div class="cc"><b>${fmt(p.c)}</b>${t("cites")}</div></li>`).join("") || `<li class="empty" style="display:block">${t("none")}</li>`;
}
function dl(nm, txt, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], {type})); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
function save() { const q = new URLSearchParams(); if (lang === "en") q.set("lang", "en"); if (F.y1 !== Y0 || F.y2 !== Y1) q.set("y", F.y1 + "-" + F.y2); ["tp", "m", "q", "ty", "s"].forEach(k => F[k] && q.set(k, F[k])); const s = q.toString(); try { history.replaceState(null, "", (s ? "?" + s : location.pathname) + location.hash); } catch {} }

function language() {
  const de = document.documentElement; de.lang = lang; de.dir = lang === "ar" ? "rtl" : "ltr"; const S = D.site;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  document.title = `${t("h1")}${lang === "ar" ? "، " : ", "}${S.university[lang]}`;
  $("#brand").textContent = S.department[lang]; $("#org").textContent = `${S.university[lang]}${lang === "ar" ? "، " : ", "}${S.college[lang]}`; $("#h1").textContent = t("h1");
  const ok = P.filter(p => !p.r); $("#lead").innerHTML = T[lang].lead(ok.length, Y0, Y1, new Set(ok.flatMap(p => p.m)).size);
  $("#nav").innerHTML = Object.entries(t("nav")).map(([k, v]) => `<a href="#${k}">${v}</a>`).join(""); $("#lang").textContent = t("lang"); $("#q").placeholder = t("search"); $("#q").setAttribute("aria-label", t("search")); $("#close").textContent = "×"; $("#close").setAttribute("aria-label", t("close"));
  options($("#fperson"), [["", t("all")], ...tally(ok, p => p.m).filter(([k, n]) => D.people[k].listed || n > 1).map(([k]) => [k, name(k)]).sort((a, b) => a[1].localeCompare(b[1], lang))], F.m);
  options($("#fq"), [["", t("all")], ["1", "Q1"], ["2", "Q2"], ["3", "Q3"], ["4", "Q4"], ["n", t("nq")]], F.q);
  options($("#fty"), [["", t("all")], ...tally(P, p => [p.ty]).map(([k]) => [k, t("ty")[k] || k])], F.ty);
  options($("#sort"), [["n", t("soNew")], ["o", t("soOld")], ["c", t("soC")]], $("#sort").value || "n"); $("#sort").setAttribute("aria-label", t("soNew"));
  $("#y1").setAttribute("aria-label", t("years") + " 1"); $("#y2").setAttribute("aria-label", t("years") + " 2");
  $("#methodtext").innerHTML = T[lang].method.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join("");
  $("#foot").textContent = `${S.department[lang]}${lang === "ar" ? "، " : ", "}${S.university[lang]}`; $("#upd").textContent = `${t("updated")}: ${new Date(D.updated).toLocaleDateString(lang === "ar" ? "ar-u-ca-gregory-nu-latn" : "en-GB", {year: "numeric", month: "long", day: "numeric"})}`;
  drawScan(); render();
}
function start(data) {
  D = data; P = D.pubs; const ys = P.map(p => p.y); Y0 = Math.min(...ys); Y1 = Math.max(...ys); F = fresh();
  const [a, b] = (url.get("y") || "").split("-").map(Number); if (a >= Y0 && b <= Y1 && a <= b) { F.y1 = a; F.y2 = b; }
  if (D.topics.some(x => x.id === url.get("tp"))) F.tp = url.get("tp"); if (D.people[url.get("m")]) F.m = url.get("m"); if (/^[1-4n]$/.test(url.get("q") || "")) F.q = url.get("q"); if (P.some(p => p.ty === url.get("ty"))) F.ty = url.get("ty"); F.s = url.get("s") || ""; $("#q").value = F.s;
  ["#y1", "#y2"].forEach(i => { $(i).min = Y0; $(i).max = Y1; });
  $("#y1").oninput = e => setF({y1: Math.min(+e.target.value, F.y2)}); $("#y2").oninput = e => setF({y2: Math.max(+e.target.value, F.y1)});
  $("#fperson").onchange = e => setF({m: e.target.value}); $("#fq").onchange = e => setF({q: e.target.value}); $("#fty").onchange = e => setF({ty: e.target.value}); $("#reset").onclick = () => setF({...fresh(), s: F.s});
  $("#q").oninput = e => { F.s = e.target.value; shown = 20; list(); save(); }; $("#sort").onchange = list; $("#more").onclick = () => { shown += 30; list(); };
  $("#lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; language(); };
  $("#pubs").onclick = async e => { const d = e.target.dataset; if (d.tp) setF({tp: d.tp}); else if (d.c) { try { await navigator.clipboard.writeText(cite(P[d.c])); e.target.textContent = t("copied"); } catch { prompt(t("copy"), cite(P[d.c])); } } };
  $("#close").onclick = () => $("#drawer").close(); $("#drawer").onclick = e => { if (e.target === $("#drawer")) $("#drawer").close(); };
  $("#csv").onclick = () => { const q = v => { v = String(v ?? ""); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    dl("publications.csv", "\ufeff" + [["Year", "Title", "Authors", "Department authors", "Journal", "Quartile", "Type", "Citations", "Open access", "Retracted", "DOI", "PMID", "Link"], ...found().map(p => [p.y, p.t, (p.a || []).map(a => a[0]).join("; "), p.m.map(m => D.people[m].en).join("; "), p.v, p.q ? "Q" + p.q : "", p.ty, p.c, p.oa ? "Yes" : "No", p.r ? "Yes" : "", p.doi, p.pmid, link(p)])].map(r => r.map(q).join(",")).join("\r\n"), "text/csv"); };
  $("#bib").onclick = () => dl("publications.bib", found().map((p, i) => `@${p.ty === "book-chapter" ? "incollection" : "article"}{najran${p.y}_${i + 1},\n  title = {${p.t}},\n  author = {${(p.a || []).map(a => a[0]).join(" and ")}},\n  ${p.ty === "book-chapter" ? "booktitle" : "journal"} = {${p.v || ""}},\n  year = {${p.y}}${p.vol ? `,\n  volume = {${p.vol}}` : ""}${p.iss ? `,\n  number = {${p.iss}}` : ""}${p.pp ? `,\n  pages = {${p.pp}}` : ""}${p.doi ? `,\n  doi = {${p.doi}}` : ""}\n}`).join("\n\n"), "application/x-bibtex");
  language();
}
if (window.DATA) start(window.DATA); else fetch("data/publications.json").then(r => { if (!r.ok) throw r.status; return r.json(); }).then(start).catch(() => { $("#h1").textContent = "تعذّر تحميل البيانات"; $("#lead").textContent = "The data file could not be loaded."; });
})();
