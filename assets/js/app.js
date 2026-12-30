{
const T = {
  ar: {
    brand:'د. عبدالله العاصمي عسيري', ctaPubs:'استعرض الأبحاث', ctaContact:'تواصل معي',
    nav:{about:'نبذة',experience:'الخبرات',education:'المؤهلات',research:'الأبحاث',leadership:'القيادة واللجان',media:'الإعلام والمشاركات',contact:'التواصل'},
    sAbout:'نبذة تعريفية', sInterests:'الاهتمامات البحثية', sSkills:'المهارات', sTeaching:'المقررات التي يدرّسها',
    sExp:'المسيرة المهنية', sOther:'أدوار وخبرات أخرى', sEdu:'المؤهلات العلمية', sAwards:'الجوائز والتكريم', sCourses:'الدورات والشهادات المهنية', hrs:'ساعة تدريبية', cme:'ساعة تعليم طبي مستمر (CME)', fAll:'الكل', showMoreN:n=>`عرض الكل (${n})`, sThanks:'شهادات الشكر والتقدير', sConf:'المؤتمرات والملتقيات العلمية', confHrs:'ساعة تعليمية',
    sResearch:'الأبحاث والمنشورات العلمية', researchLead:'أبحاث في الرنين المغناطيسي والتصوير العصبي وتطبيقات الذكاء الاصطناعي لتشخيص أورام الدماغ. ابحث بالعنوان أو المجلة أو المؤلف، أو اضغط على سنة لتصفيتها.',
    scholar:'الملف في Google Scholar', search:'ابحث في المنشورات…', all:'الكل',
    sortNew:'الأحدث أولاً', sortOld:'الأقدم أولاً', sortTitle:'حسب العنوان',
    topics:{'mri':'الرنين المغناطيسي','brain-tumor':'أورام الدماغ','ai':'الذكاء الاصطناعي','spinal-cord':'الحبل الشوكي','safety-dose':'السلامة والجرعات','medical-ai':'ذكاء اصطناعي طبي آخر'},
    firstAuthor:'باحث أول', conf:'مؤتمرات', newPub:'جديد', count:(n,t)=>`يعرض ${n} من ${t} منشوراً`,
    doi:'فتح البحث', copy:'نسخ الاقتباس APA', copied:'تم نسخ الاقتباس', none:'لا توجد نتائج مطابقة.', reset:'إعادة الضبط', verify:'عرض السجل في المصدر', honTitle:'تميّز بحثي عالمي', showAll:n=>`عرض جميع المنشورات (${n})`,
    sLead:'القيادة الأكاديمية واللجان', leadLead:'رئاسة وعضوية لجان دائمة ومؤقتة ومجالس على مستوى الجامعة والكلية والقسم، وعلى المستوى الوطني.',
    roles:{chair:'رئيس',vice:'نائب',member:'عضو'}, levels:{national:'وطني',university:'الجامعة',college:'الكلية',department:'القسم'},
    sInit:'مبادرات وبرامج ومشاركات تطوعية',
    expTypes:{all:'الكل',leadership:'قيادية',academic:'أكاديمية',clinical:'سريرية'}, current:'حالياً',
    sMedia:'الظهور الإعلامي والمشاركات', mediaLead:'مشاركات علمية وتوعوية وتطويرية عبر التلفزيون والبودكاست والمحاضرات والدورات المجتمعية.',
    kinds:{tv:'تلفزيون',podcast:'بودكاست',webinar:'محاضرة علمية',workshop:'ورشة عمل',course:'دورة تدريبية',talk:'محاضرة ولقاء'},
    mtags:{all:'الكل',science:'علمية',development:'تطويرية',community:'مجتمعية'},
    watch:'شاهد اللقاء', watchYt:'على يوتيوب',
    sContact:'التواصل', contactLead:'يسعدني تواصلكم للتعاون البحثي أو الاستشارات أو المحاضرات والمشاركات.',
    lEmail:'البريد الإلكتروني', lWork:'البريد الجامعي', lX:'منصة إكس', lSnap:'سناب شات', lScholar:'Google Scholar', lUni:'الصفحة الرسمية بجامعة نجران',
    snapScan:'امسح الكود لإضافتي على سناب شات', printCv:'نسخة السيرة الذاتية للطباعة (PDF)', updated:'آخر تحديث:'
  },
  en: {
    brand:'Dr. Abdullah Alasmy Asiri', ctaPubs:'Explore research', ctaContact:'Get in touch',
    nav:{about:'About',experience:'Experience',education:'Education',research:'Research',leadership:'Leadership',media:'Media',contact:'Contact'},
    sAbout:'About', sInterests:'Research interests', sSkills:'Skills', sTeaching:'Courses taught',
    sExp:'Career', sOther:'Other roles', sEdu:'Education', sAwards:'Awards & honours', sCourses:'Professional courses & certificates', hrs:'training hours', cme:'CME hours', fAll:'All', showMoreN:n=>`Show all (${n})`, sThanks:'Letters of appreciation', sConf:'Conferences & scientific meetings', confHrs:'education hours',
    sResearch:'Research & publications', researchLead:'Research on MRI, neuroimaging and artificial intelligence for brain tumour diagnosis. Search by title, journal or author, or tap a year to filter.',
    scholar:'Google Scholar profile', search:'Search publications…', all:'All',
    sortNew:'Newest first', sortOld:'Oldest first', sortTitle:'By title',
    topics:{'mri':'MRI','brain-tumor':'Brain tumours','ai':'Artificial intelligence','spinal-cord':'Spinal cord','safety-dose':'Safety & dose','medical-ai':'Other medical AI'},
    firstAuthor:'First author', conf:'Conference', newPub:'New', count:(n,t)=>`Showing ${n} of ${t} publications`,
    doi:'Open paper', copy:'Copy APA citation', copied:'Citation copied', none:'No matching publications.', reset:'Reset', verify:'View the record', honTitle:'International research recognition', showAll:n=>`Show all ${n} publications`,
    sLead:'Academic leadership & committees', leadLead:'Chair and member of standing and ad-hoc committees and councils at national, university, college and department level.',
    roles:{chair:'Chair',vice:'Vice-chair',member:'Member'}, levels:{national:'National',university:'University',college:'College',department:'Department'},
    sInit:'Initiatives, programmes & volunteering',
    expTypes:{all:'All',leadership:'Leadership',academic:'Academic',clinical:'Clinical'}, current:'Present',
    sMedia:'Media & public engagement', mediaLead:'Scientific, awareness and personal-development contributions on television, podcasts, lectures and community courses.',
    kinds:{tv:'Television',podcast:'Podcast',webinar:'Scientific webinar',workshop:'Workshop',course:'Training course',talk:'Talk'},
    mtags:{all:'All',science:'Scientific',development:'Development',community:'Community'},
    watch:'Watch the interview', watchYt:'On YouTube',
    sContact:'Contact', contactLead:'Happy to hear from you about research collaboration, consulting, lectures and speaking.',
    lEmail:'Email', lWork:'University email', lX:'X (Twitter)', lSnap:'Snapchat', lScholar:'Google Scholar', lUni:'Najran University profile',
    snapScan:'Scan to add me on Snapchat', printCv:'Printable CV (PDF)', updated:'Last updated:'
  }
};

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ar';
try { L = localStorage.getItem('cv-lang') || 'ar'; } catch (e) {}
if (/[?&]lang=en/.test(location.search)) L = 'en'; else if (/[?&]lang=ar/.test(location.search)) L = 'ar';
const tr = o => (o && typeof o === 'object') ? (o[L] ?? o.en ?? '') : (o ?? '');
let CV, PUBS;
const st = { q:'', topic:'all', year:null, sort:'new', exp:'all', com:'all', media:'all', all:false };

const ICON = {
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.5l11.2 14.5Z"/></svg>',
  snap:'<svg viewBox="0 0 24 24" fill="#fffc00" stroke="#111" stroke-width="1"><path d="M12 2.5c3 0 5.2 2.3 5.2 5.3v2.3c.6.2 1.4-.2 1.8 0 .6.3.4 1.1-.2 1.4-.6.3-1.7.5-1.8 1.1.4 1.6 2 3.4 3.8 3.8.4.1.4.6.1.8-.7.5-1.8.5-2.3.9-.2.4 0 1-.5 1.2-.6.2-1.5-.2-2.5 0-1.2.3-2 1.8-3.6 1.8s-2.4-1.5-3.6-1.8c-1-.2-1.9.2-2.5 0-.5-.2-.3-.8-.5-1.2-.5-.4-1.6-.4-2.3-.9-.3-.2-.3-.7.1-.8 1.8-.4 3.4-2.2 3.8-3.8-.1-.6-1.2-.8-1.8-1.1-.6-.3-.8-1.1-.2-1.4.4-.2 1.2.2 1.8 0V7.8c0-3 2.2-5.3 5.2-5.3Z"/></svg>',
  scholar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 10l11 7 9-5.7V17h2v-7L12 3Zm-6 11.3V18c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.7l-6 3.8-6-3.8Z"/></svg>',
  uni:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10 12 4l9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  medal:'<svg viewBox="0 0 64 64" fill="none"><path d="M20 4h10l6 16H26z" fill="#d23b33"/><path d="M44 4H34l-6 16h10z" fill="#9b2a24"/><circle cx="32" cy="40" r="19" fill="#e8c26a"/><circle cx="32" cy="40" r="13" fill="none" stroke="#a37d2c" stroke-width="2.5"/><path d="m32 31 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L32 45.4l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z" fill="#a37d2c"/></svg>',
  star:'<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="28" fill="#d23b33"/><path d="m32 14 5.3 11 12 1.7-8.7 8.4 2 11.9L32 41.4 21.4 47l2-11.9-8.7-8.4 12-1.7z" fill="#fff"/></svg>',
  trophy:'<svg viewBox="0 0 64 64" fill="none"><path d="M18 6h28v14c0 9-6 16-14 16s-14-7-14-16z" fill="#e8c26a"/><path d="M18 12H8c0 8 4 13 11 14M46 12h10c0 8-4 13-11 14" stroke="#e8c26a" stroke-width="4"/><path d="M28 36h8v10h-8z" fill="#a37d2c"/><rect x="18" y="46" width="28" height="10" rx="2" fill="#d23b33"/><text x="32" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#7a5c1c" font-family="sans-serif">3MT</text></svg>'
};

function mriSvg() {
  // stylised axial MRI slice with scanner-bore rings and a sweeping scan line
  const rings = [196, 184, 172].map((r, i) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="#fff" stroke-opacity="${.10 + i * .05}" stroke-width="${i ? 1 : 2}"/>`).join('');
  const ticks = Array.from({length:72}, (_, i) => {
    const a = i * Math.PI / 36, r1 = 196, r2 = i % 6 ? 189 : 182;
    return `<line x1="${200 + r1 * Math.cos(a)}" y1="${200 + r1 * Math.sin(a)}" x2="${200 + r2 * Math.cos(a)}" y2="${200 + r2 * Math.sin(a)}" stroke="#fff" stroke-opacity=".25"/>`;
  }).join('');
  $('#mri').innerHTML = `<defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#d23b33" stop-opacity="0"/><stop offset=".5" stop-color="#ff5a4f" stop-opacity=".85"/><stop offset="1" stop-color="#d23b33" stop-opacity="0"/></linearGradient>
    <clipPath id="bore"><circle cx="200" cy="200" r="148"/></clipPath></defs>
    ${rings}${ticks}
    <circle cx="200" cy="200" r="158" fill="none" stroke="#d23b33" stroke-width="2" stroke-dasharray="4 10" opacity=".8"><animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="60s" repeatCount="indefinite"/></circle>
    
    <g class="sweep" clip-path="url(#bore)"><rect x="52" y="0" width="296" height="2" fill="url(#sw)"><animate attributeName="y" values="52;348;52" dur="8s" repeatCount="indefinite"/></rect></g>`;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) $('#mri .sweep').remove();
}

function apply() {
  const D = T[L];
  document.documentElement.lang = L;
  document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = L === 'ar' ? 'د. عبدالله العاصمي عسيري — السيرة الذاتية' : 'Dr. Abdullah Alasmy Asiri — Curriculum Vitae';
  $('#lang').textContent = L === 'ar' ? 'EN' : 'ع';
  document.querySelectorAll('[data-t]').forEach(el => { const v = D[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
  $('#nav').innerHTML = Object.entries(D.nav).map(([k, v]) => `<a href="#${k}">${esc(v)}</a>`).join('');
  const P = CV.profile;
  $('#h-name').textContent = tr(P.name);
  $('#h-sub').textContent = tr(P.subtitle);
  const hb = $('#honour'); if (P.highlights) { hb.innerHTML = `<div class="wrap hon-in"><p class="hon-h">${esc(T[L].honTitle)}</p><div class="hon-g">${P.highlights.map(h => `<a class="hon" href="${esc(h.url)}" target="_blank" rel="noopener"><b class="n">${L === 'ar' ? 'أفضل' : 'Top'} <i>${esc(h.big)}</i></b><span><strong>${esc(tr(h.title))}</strong><small class="src">${esc(tr(h.source))}</small><small>${esc(tr(h.text))}</small><em>${esc(T[L].verify)} ↗</em></span></a>`).join('')}</div></div>`; hb.hidden = false; }
  $('#h-title').textContent = tr(P.title);
  $('#h-pubas').textContent = tr(P.publishedAs);
  $('#h-summary').textContent = tr(P.summary);
  $('#h-photo').alt = tr(P.name);
  $('#about-text').textContent = tr(P.summary);
  $('#stats').innerHTML = CV.stats.map(s => `<div class="stat${s.display ? ' hi' : ''}"><b ${s.display ? '' : `data-n="${s.key === 'pubs' ? PUBS.length : s.value}"`}>${s.display ? `<span>${L === 'ar' ? 'أفضل' : 'Top'}</span> ${esc(s.display)}` : `0<span>${esc(s.suffix || '')}</span>`}</b><small>${esc(tr(s.label))}</small></div>`).join('');
  countUp();
  const chips = a => a.map(x => `<li>${esc(tr(x))}</li>`).join('');
  $('#interests').innerHTML = chips(P.interests);
  $('#skills').innerHTML = chips(CV.skills);
  $('#teaching').innerHTML = chips(CV.teaching);
  $('#scholar').href = CV.contact.scholar;
  $('#q').placeholder = D.search;
  $('#q').value = st.q;
  $('#sort').innerHTML = [['new', D.sortNew], ['old', D.sortOld], ['title', D.sortTitle]].map(([v, t]) => `<option value="${v}"${st.sort === v ? ' selected' : ''}>${esc(t)}</option>`).join('');
  $('#foot-name').textContent = `© ${new Date().getFullYear()} ${tr(P.name)}`;
  $('#updated').textContent = CV.meta.lastUpdated;
  renderExp(); renderEdu(); renderYears(); renderTopics(); renderPubs(); renderComs(); renderInits(); renderMedia(); renderContact();
  observe();
}

function seg(el, opts, cur, key, after) {
  el.innerHTML = opts.map(([v, t, n]) => `<button type="button" data-v="${v}" aria-pressed="${cur === v}">${esc(t)}${n != null ? `<b>${n}</b>` : ''}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; st[key] = b.dataset.v; seg(el, opts, st[key], key, after); after(); };
}

function renderExp() {
  const D = T[L], E = CV.experience;
  seg($('#exp-filter'), Object.entries(D.expTypes).map(([k, v]) => [k, v, k === 'all' ? E.length : E.filter(x => x.type === k).length]), st.exp, 'exp', renderExp);
  $('#timeline').innerHTML = E.filter(x => st.exp === 'all' || x.type === st.exp).map(x => `
    <li class="${x.current ? 'cur' : ''}"><div class="when">${esc(tr(x.period))}</div>
    <div><h4>${esc(tr(x.role))}<span class="tag">${esc(D.expTypes[x.type])}</span></h4><p>${esc(tr(x.org))}</p>${x.detail ? `<p class="tl-note">${esc(tr(x.detail))}</p>` : ''}</div></li>`).join('');
  $('#other').innerHTML = CV.otherRoles.map(x => `<li>${esc(tr(x.role))}${tr(x.period) ? `<small>${esc(tr(x.period))}</small>` : ''}</li>`).join('');
}

function renderEdu() {
  const roleL = CV.roleLabels || {};
  $('#courses').innerHTML = (CV.courses || []).map(x => `<article class="rv"><div class="cyr">${esc(x.year || '—')}</div><div><h4>${esc(tr(x.title))}</h4><p>${esc(tr(x.issuer))}</p><p class="cmeta">${esc(tr(x.date))}${x.hours ? ` · ${esc(x.hours)} ${esc(x.cme ? T[L].cme : T[L].hrs)}` : ''}${x.mode ? ` · ${esc(tr(x.mode))}` : ''}</p></div></article>`).join('');
  $('#confs').innerHTML = (CV.conferences || []).map(x => `<article class="rv" data-role="${esc(x.role || '')}"><div class="cyr">${esc(x.year || '—')}</div><div>${x.role && roleL[x.role] ? `<span class="crole r-${esc(x.role)}">${esc(tr(roleL[x.role]))}</span>` : ''}<h4>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(tr(x.title))}</a>` : esc(tr(x.title))}</h4>${tr(x.place) ? `<p>${esc(tr(x.place))}</p>` : ''}${x.also ? `<p>${esc(tr(x.also))}</p>` : ''}${x.contribution ? `<p class="ccon">${esc(tr(x.contribution))}</p>` : ''}${x.date ? `<p class="cmeta">${esc(tr(x.date))}${x.hours ? ` · ${esc(x.hours)} ${esc(T[L].confHrs)}` : ''}</p>` : ''}</div></article>`).join('');
  const confRoles = ['speaker', 'presenter', 'exhibitor', 'participant'].filter(r => (CV.conferences || []).some(c => c.role === r));
  $('#conf-filter').innerHTML = [['', T[L].fAll, (CV.conferences || []).length], ...confRoles.map(r => [r, tr(roleL[r]), CV.conferences.filter(c => c.role === r).length])].map(([r, l, n], k) => `<button type="button" class="chip${k ? '' : ' on'}" data-r="${esc(r)}">${esc(l)} <b>${n}</b></button>`).join('');
  $('#conf-filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#conf-filter').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const r = b.dataset.r; [...$('#confs').children].forEach(a => a.classList.toggle('off', !!r && a.dataset.role !== r)); fold('confs', 8); };
  $('#thanks').innerHTML = (CV.appreciation || []).map(x => `<li class="rv"><span class="tyr">${esc(x.year)}</span><div><b>${esc(tr(x.title))}</b><small>${esc(tr(x.from))}</small></div></li>`).join('');
  fold('courses', 6); fold('confs', 8);
  $('#edu').innerHTML = CV.education.map(x => `<article class="rv"><div class="yr">${esc(x.year)}</div><h4>${esc(tr(x.degree))}</h4><p>${esc(tr(x.institution))}</p>${x.detail ? `<p>${esc(tr(x.detail))}</p>` : ''}</article>`).join('');
  $('#awards').innerHTML = CV.awards.map(x => `<article class="rv">${ICON[x.icon]}<div><h4>${esc(tr(x.title))}</h4><p>${esc(tr(x.detail))} · ${esc(x.year)}</p>${x.url ? `<p><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(T[L].verify)} ↗</a></p>` : ''}</div></article>`).join('');
}

function renderYears() {
  const ys = {}; PUBS.forEach(p => ys[p.year] = (ys[p.year] || 0) + 1);
  const min = Math.min(...PUBS.map(p => p.year)), max = Math.max(...PUBS.map(p => p.year)), top = Math.max(...Object.values(ys));
  let h = '';
  for (let y = min; y <= max; y++) {
    const n = ys[y] || 0;
    h += `<button type="button" data-y="${y}" aria-pressed="${st.year === y}" ${n ? '' : 'disabled'} aria-label="${y}: ${n}"><em>${n || ''}</em><i style="height:${n ? Math.max(6, n / top * 100) : 2}%"></i><span>${y}</span></button>`;
  }
  $('#years').innerHTML = h;
}

function renderTopics() {
  const D = T[L], keys = ['all', 'mri', 'brain-tumor', 'ai', 'spinal-cord', 'safety-dose', 'medical-ai', 'first', 'conference'];
  const n = k => k === 'all' ? PUBS.length : k === 'first' ? PUBS.filter(p => p.firstAuthor).length : k === 'conference' ? PUBS.filter(p => p.type === 'conference').length : PUBS.filter(p => p.topics.includes(k)).length;
  const lab = k => k === 'all' ? D.all : k === 'first' ? D.firstAuthor : k === 'conference' ? D.conf : D.topics[k];
  $('#topics').innerHTML = keys.map(k => `<button type="button" data-k="${k}" aria-pressed="${st.topic === k}">${esc(lab(k))}<b>${n(k)}</b></button>`).join('');
}

const hl = (s, q) => { const e = esc(s); if (!q) return e; const r = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return e.replace(r, '<mark>$1</mark>'); };

function renderPubs() {
  const D = T[L], q = st.q.trim().toLowerCase();
  let list = PUBS.filter(p => {
    if (st.year && p.year !== st.year) return false;
    if (st.topic === 'first' && !p.firstAuthor) return false;
    if (st.topic === 'conference' && p.type !== 'conference') return false;
    if (!['all', 'first', 'conference'].includes(st.topic) && !p.topics.includes(st.topic)) return false;
    return !q || (p.title + ' ' + p.venue + ' ' + p.authors + ' ' + p.year + ' ' + (p.doi || '')).toLowerCase().includes(q);
  });
  list.sort(st.sort === 'old' ? (a, b) => a.year - b.year || a.id.localeCompare(b.id) : st.sort === 'title' ? (a, b) => a.title.localeCompare(b.title) : (a, b) => b.year - a.year || b.id.localeCompare(a.id));
  $('#count').innerHTML = esc(D.count(list.length, PUBS.length)) + (st.q || st.year || st.topic !== 'all' ? ` · <a href="#research" id="reset">${esc(D.reset)}</a>` : '');
  const qr = st.q.trim(), total = list.length, LIM = 10;
  if (!st.all && !qr && total > LIM) list = list.slice(0, LIM);
  $('#more').innerHTML = list.length < total ? `<button type="button" class="btn ghost" id="showall">${esc(D.showAll(total))}</button>` : '';
  const sa = $('#showall'); if (sa) sa.onclick = () => { st.all = true; renderPubs(); };
  $('#pubs').innerHTML = list.length ? list.map(p => `
    <li class="pub"><div class="y">${p.year}</div><div>
      <div class="badges">${p.new ? `<span class="new">${esc(D.newPub)}</span>` : ''}${p.firstAuthor ? `<span class="fa">${esc(D.firstAuthor)}</span>` : ''}${p.topics.filter(t => t !== 'ai' || !p.topics.includes('brain-tumor')).map(t => `<span>${esc(D.topics[t])}</span>`).join('')}${p.type === 'conference' ? `<span>${esc(D.conf)}</span>` : ''}</div>
      <h4>${hl(p.title, qr)}</h4>
      <p class="au">${hl(p.authors, qr).replace(/(Asiri, A\.(?: A\.)?)/g, '<b>$1</b>')}</p>
      <p class="ve"><i>${hl(p.venue, qr)}</i>${p.doi ? ` · DOI: ${hl(p.doi, qr)}` : ''}</p>
      <div class="act">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(D.doi)} ↗</a>` : ''}<button type="button" data-cite="${esc(p.id)}">${esc(D.copy)}</button></div>
    </div></li>`).join('') : `<li class="pub"><div></div><p>${esc(D.none)}</p></li>`;
  const r = $('#reset'); if (r) r.onclick = e => { e.preventDefault(); Object.assign(st, { q:'', topic:'all', year:null }); $('#q').value = ''; renderYears(); renderTopics(); renderPubs(); };
}

function renderComs() {
  const D = T[L], C = CV.committees, order = { chair:0, vice:1, member:2 };
  seg($('#com-filter'), [['all', D.all, C.length], ...['chair', 'vice', 'member'].map(k => [k, D.roles[k], C.filter(c => c.role === k).length])], st.com, 'com', renderComs);
  $('#coms').innerHTML = C.filter(c => st.com === 'all' || c.role === st.com).sort((a, b) => order[a.role] - order[b.role])
    .map(c => `<li><span class="r ${c.role}">${esc(D.roles[c.role])}</span><p>${esc(tr(c.name))}<br><small>${esc(D.levels[c.level])}</small></p></li>`).join('');
}

function renderInits() {
  $('#inits').innerHTML = CV.initiatives.map(x => `<article class="rv"><h4>${esc(tr(x.title))}</h4><p>${esc(tr(x.detail))}</p></article>`).join('');
}

function renderMedia() {
  const D = T[L], M = CV.media, f = M.find(m => m.youtube);
  if (f) {
    $('#feature').innerHTML = `<button class="vid" type="button" id="play" aria-label="${esc(D.watch)}"><img src="${esc(f.image)}" alt=""></button>
      <div class="txt"><p class="src">${esc(D.kinds[f.kind])} · ${esc(tr(f.outlet))}</p><h3>${esc(tr(f.title))}</h3><p>${esc(tr(f.desc))}</p>
      <div class="cta"><a class="btn primary" href="${esc(f.url)}" target="_blank" rel="noopener">${esc(D.watch)} — ${esc(D.watchYt)} ↗</a>${f.more ? `<a class="btn ghost" href="${esc(f.more.url)}" target="_blank" rel="noopener">${esc(tr(f.more.label))} ↗</a>` : ''}</div></div>`;
    $('#play').onclick = () => {
      const fr = document.createElement('iframe');
      fr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.youtube)}?autoplay=1&rel=0`;
      fr.allow = 'autoplay; encrypted-media; picture-in-picture'; fr.allowFullscreen = true; fr.title = tr(f.title);
      $('#play').replaceWith(fr);
    };
  }
  const rest = M.filter(m => m !== f);
  seg($('#media-filter'), Object.entries(D.mtags).map(([k, v]) => [k, v, k === 'all' ? rest.length : rest.filter(m => m.tags.includes(k)).length]), st.media, 'media', renderMedia);
  $('#media-grid').innerHTML = rest.slice().sort((a, b) => !!b.image - !!a.image).filter(m => st.media === 'all' || m.tags.includes(st.media)).map(m => `
    <article class="mcard${m.image ? '' : ' slim'}">${m.image ? `<div class="ph"><img src="${esc(m.image)}" alt="" loading="lazy"></div>` : ''}
    <div class="bd"><span class="k">${esc(D.kinds[m.kind])}${m.date ? ' · ' + esc(m.date.slice(0, 4)) : ''}</span><h4>${esc(tr(m.title))}</h4><p>${esc(tr(m.outlet))}</p>${m.desc ? `<p>${esc(tr(m.desc))}</p>` : ''}</div></article>`).join('');
}

function renderContact() {
  const D = T[L], C = CV.contact;
  const rows = [
    ['mail', D.lEmail, C.email, 'mailto:' + C.email],
    ['x', D.lX, '@' + C.x.handle, C.x.url],
    ['snap', D.lSnap, C.snapchat.handle, C.snapchat.url],
    ['scholar', D.lScholar, 'Abdullah A. Asiri', C.scholar],
    ['mail', D.lWork, C.workEmail, 'mailto:' + C.workEmail]
  ];
  $('#links').innerHTML = rows.map(([i, l, v, h]) => `<li><a href="${esc(h)}" ${h.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${ICON[i]}<span><small>${esc(l)}</small><b>${esc(v)}</b></span></a></li>`).join('');
}

function countUp() {
  document.querySelectorAll('.stat b[data-n]').forEach(b => {
    const n = +b.dataset.n, suf = b.querySelector('span').outerHTML;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { b.innerHTML = n + suf; return; }
    let t0; const step = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1100); b.innerHTML = Math.round(n * (1 - (1 - k) ** 3)) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

let io;
function observe() {
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.12 });
  document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
}

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin:'-45% 0px -50% 0px' });

function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2200); }

$('#lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('cv-lang', L); } catch (e) {} apply(); };
$('#q').oninput = e => { st.q = e.target.value; renderPubs(); };
$('#sort').onchange = e => { st.sort = e.target.value; renderPubs(); };
$('#topics').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.topic = b.dataset.k; renderTopics(); renderPubs(); };
$('#years').onclick = e => { const b = e.target.closest('button'); if (!b) return; const y = +b.dataset.y; st.year = st.year === y ? null : y; renderYears(); renderPubs(); };
$('#pubs').onclick = async e => {
  const b = e.target.closest('[data-cite]'); if (!b) return;
  const p = PUBS.find(x => x.id === b.dataset.cite);
  try { await navigator.clipboard.writeText(p.apa); toast(T[L].copied); } catch (err) { toast(p.apa.slice(0, 90) + '…'); }
};

function fold(id, n) {
  const box = $('#' + id), btn = $('#' + id + '-more'); if (!box || !btn) return;
  if (box.dataset.open) { box.classList.remove('folded'); btn.innerHTML = ''; return; }
  const vis = [...box.children].filter(a => !a.classList.contains('off'));
  vis.forEach((a, i) => a.classList.toggle('extra', i >= n));
  box.classList.toggle('folded', vis.length > n);
  btn.innerHTML = vis.length > n ? `<button type="button" class="btn ghost2">${esc(T[L].showMoreN(vis.length))}</button>` : '';
  const b = btn.querySelector('button'); if (b) b.onclick = () => { box.dataset.open = '1'; box.classList.remove('folded'); btn.innerHTML = ''; box.querySelectorAll('.rv').forEach(a => a.classList.add('in')); };
}
Promise.all([fetch('data/cv.json?v=17').then(r => r.json()), fetch('data/publications.json?v=17').then(r => r.json())]).then(([c, p]) => {
  CV = c; PUBS = p; mriSvg(); apply();
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
}).catch(err => { document.body.insertAdjacentHTML('afterbegin', `<p style="padding:16px;background:#d23b33;color:#fff">Could not load CV data: ${esc(err.message)}</p>`); });
}
