#!/usr/bin/env python3
"""Rebuild data/publications.json from open bibliographic sources (standard library only).

Sources: OpenAlex (main), PubMed, Europe PMC, Crossref. Optional: data/manual_publications.json,
and data/exclude.json (DOIs to drop). Department-specific settings: data/config.json, data/members.json.

  python3 scripts/update_data.py                 rebuild
  CACHE=/some/dir python3 scripts/update_data.py keep downloaded pages while testing
"""
import gzip, hashlib, html, json, os, re, sys, time, unicodedata, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = lambda *p: os.path.join(ROOT, "data", *p)
load = lambda p, dflt=None: json.load(open(D(p), encoding="utf-8")) if os.path.exists(D(p)) else dflt
CFG, MEMBERS = load("config.json"), load("members.json")["members"]
A = {k: re.compile(v, re.I) for k, v in CFG["affiliation"].items()}
CACHE = os.environ.get("CACHE")
FAILED = []


def fetch(url, tries=4, timeout=60):
    fp = CACHE and os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest())
    if fp and os.path.exists(fp):
        return open(fp, "rb").read()
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "department-research-dashboard/1.0", "Accept-Encoding": "gzip"})
            r = urllib.request.urlopen(req, timeout=timeout)
            b = r.read()
            if r.headers.get("Content-Encoding") == "gzip": b = gzip.decompress(b)
            if fp:
                os.makedirs(CACHE, exist_ok=True); open(fp, "wb").write(b)
            return b
        except Exception as e:  # network errors: retry, then report
            err = e; time.sleep(3 * (k + 1))
    print("  ! failed:", url[:110], err, file=sys.stderr)
    FAILED.append(url.split("/")[2])
    return None


def fetch_json(url, **k):
    b = fetch(url, **k)
    return json.loads(b) if b else None


# ------------------------------------------------------------------ affiliation rules
def in_department(text):
    """True when one single affiliation names both the university and the department."""
    return any(A["university"].search(p) and A["department"].search(p) and not A["exclude"].search(p)
               for p in (text or "").split(";"))


def plain_member(text):
    """A known department member who wrote only the college or the university."""
    return any(A["university"].search(p) and A["member_plain"].search(p) and not A["other_department"].search(p)
               for p in (text or "").split(";"))


# ------------------------------------------------------------------ helpers
def clean(t):
    t = html.unescape(html.unescape(t or ""))
    t = re.sub(r"</?[a-zA-Z][^>]*>", "", t)
    return re.sub(r"\s+", " ", t).strip().rstrip(".")


def doi_of(d):
    return re.sub(r"^https?://(dx\.)?doi\.org/", "", (d or "").strip().lower()) or None


def tkey(t):
    return re.sub(r"[^a-z0-9\u0600-\u06ff]", "", clean(t).lower())[:110]


def nkey(n):
    s = unicodedata.normalize("NFKD", (n or "").replace("\u2010", "-")).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\b(dr|prof|mr|ms)\b\.?", " ", s)
    return " ".join(re.sub(r"[^a-z ]", " ", s.replace("-", "")).split())


BY_OA, BY_NAME = {}, {}
for m in MEMBERS:
    for i in m.get("openalex", []):
        BY_OA[i] = m["id"]
    for n in [m["en"]] + m.get("aliases", []):
        BY_NAME[nkey(n)] = m["id"]


def person(name, oa):
    return BY_OA.get(oa) or BY_NAME.get(nkey(name)) or ("a:" + nkey(name))


# ------------------------------------------------------------------ store
WORKS, IDX, PEOPLE = [], {}, {}


def keys(r):
    out = []
    if r.get("doi"): out.append("d:" + r["doi"])
    if r.get("pmid"): out.append("p:" + str(r["pmid"]))
    if len(tkey(r["title"])) > 25: out.append("t:" + tkey(r["title"]))
    return out


SKIP_TYPES = {"paratext", "erratum", "peer-review", "retraction", "supplementary-materials", "dataset",
              "study-registration", "grant", "libguides", "component", "software", "journal-issue", "posted-content-review"}


def add(source, r, dept):
    """dept: [(name, openalex_id)] of the authors who belong to the department."""
    r["title"] = clean(r.get("title"))
    if not dept or not r["title"] or r.get("type") in SKIP_TYPES:
        return
    if re.fullmatch(r"(subject )?index|preface|foreword|contents|table of contents|acknowledge?ments?", r["title"], re.I):
        return
    if re.match(r"(correction|erratum|corrigendum|retraction|retracted|author correction)\b[ :]", r["title"], re.I) \
            and not r["title"].lower().startswith("retracted"):
        return
    if r["title"].lower().startswith("retracted"):
        r["retracted"] = True
        r["title"] = re.sub(r"^retracted( article)?\s*:?\s*", "", r["title"], flags=re.I)
    r["doi"] = doi_of(r.get("doi"))
    w = next((IDX[k] for k in keys(r) if k in IDX), None)
    if w is None:
        w = {"src": [], "dept": []}; WORKS.append(w)
    preprint = r.get("type") == "preprint"
    if w.get("type") == "preprint" and not preprint:   # published version replaces the preprint
        for f in ("doi", "venue", "issn", "year", "date", "type", "oa_url"):
            if r.get(f): w[f] = r[f]
    for f, v in r.items():
        if f == "cited":
            w["cited"] = max(w.get("cited") or 0, v or 0)
        elif f == "retracted":
            w["retracted"] = w.get("retracted") or v
        elif f == "authors":
            if len(v) > len(w.get("authors") or []): w["authors"] = v
        elif v and not w.get(f):
            w[f] = v
    if source not in w["src"]: w["src"].append(source)
    for k in keys(r) + keys(w): IDX.setdefault(k, w)
    for name, oa in dept:
        pid = person(name, oa)
        PEOPLE.setdefault(pid, Counter())[clean(name)] += 1
        if pid not in w["dept"]: w["dept"].append(pid)
        w.setdefault("deptnames", {})[nkey(name)] = pid


# ------------------------------------------------------------------ OpenAlex
SEL = ("id,doi,title,publication_year,publication_date,type,primary_location,cited_by_count,open_access,ids,"
       "authorships,is_retracted,primary_topic,biblio")


def oa_pages(filt):
    key = os.environ.get("OPENALEX_API_KEY")
    page, out = 1, []
    while page <= 50:
        d = fetch_json("https://api.openalex.org/works?" + urllib.parse.urlencode(
            {"filter": filt, "per_page": 200, "page": page, "select": SEL, **({"api_key": key} if key else {})}))
        if not d: return out
        out += d["results"]
        if page * 200 >= d["meta"]["count"]: return out
        page += 1
    return out


def openalex():
    inst = CFG["openalex_institution"]
    this = date.today().year
    filts = [f"institutions.id:{inst},publication_year:{y}" for y in ["<2018", *range(2018, this + 2)]]
    ids = sorted(BY_OA)
    filts += ["authorships.author.id:" + "|".join(ids[i:i + 40]) for i in range(0, len(ids), 40)]
    with ThreadPoolExecutor(4) as ex:
        ws = {w["id"]: w for p in ex.map(oa_pages, filts) for w in p}
    print("OpenAlex records scanned:", len(ws))
    for w in ws.values():
        dept, authors, inst_c = [], [], {}
        for s in w.get("authorships") or []:
            au, raw = s.get("author") or {}, " ; ".join(s.get("raw_affiliation_strings") or [])
            aid = (au.get("id") or "").rsplit("/", 1)[-1] or None
            name = s.get("raw_author_name") or au.get("display_name") or ""
            if "," in name: name = " ".join(reversed([x.strip() for x in name.split(",", 1)]))
            authors.append(name)
            if in_department(raw) or ((aid in BY_OA) and plain_member(raw)): dept.append((name, aid))
            for i in s.get("institutions") or []:
                if i.get("id") and not i["id"].endswith(inst): inst_c[i["display_name"]] = i.get("country_code")
        loc = w.get("primary_location") or {}; so = loc.get("source") or {}
        b = w.get("biblio") or {}; oa = w.get("open_access") or {}
        add("OpenAlex", {
            "title": w.get("title"), "year": w.get("publication_year"), "date": w.get("publication_date"),
            "doi": w.get("doi"), "pmid": ((w.get("ids") or {}).get("pmid") or "").rsplit("/", 1)[-1] or None,
            "venue": so.get("display_name"), "issn": so.get("issn"), "type": w.get("type"),
            "cited": w.get("cited_by_count"), "oa": oa.get("is_oa"), "retracted": w.get("is_retracted"),
            "authors": authors, "inst": inst_c, "url": loc.get("landing_page_url"), "openalex": w["id"].rsplit("/", 1)[-1],
            "topic": (w.get("primary_topic") or {}).get("display_name"),
            "vol": b.get("volume"), "iss": b.get("issue"), "pp": "-".join(x for x in [b.get("first_page"), b.get("last_page")] if x)}, dept)


# ------------------------------------------------------------------ PubMed / Europe PMC / Crossref
def pubmed():
    base = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
    d = fetch_json(base + "esearch.fcgi?db=pubmed&retmode=json&retmax=5000&term=" + urllib.parse.quote(CFG["pubmed_query"]))
    ids = d["esearchresult"]["idlist"] if d else []
    print("PubMed records scanned:", len(ids))
    for i in range(0, len(ids), 200):
        x = fetch(base + "efetch.fcgi?db=pubmed&retmode=xml&id=" + ",".join(ids[i:i + 200])); time.sleep(.4)
        for art in ET.fromstring(x).iter("PubmedArticle") if x else []:
            a = art.find("MedlineCitation/Article"); dept, authors = [], []
            for au in a.iter("Author"):
                n = " ".join(filter(None, [au.findtext("ForeName"), au.findtext("LastName")]))
                if not n: continue
                authors.append(n)
                if any(in_department(f.text) for f in au.iter("Affiliation")): dept.append((n, None))
            yr = re.search(r"\d{4}", "".join(a.find("Journal/JournalIssue/PubDate").itertext()) + " " + (a.findtext("ArticleDate/Year") or ""))
            doi = next((e.text for e in art.findall("PubmedData/ArticleIdList/ArticleId") if e.get("IdType") == "doi"), None)
            types = [t.text for t in a.iter("PublicationType")]
            if "Published Erratum" in types: continue
            add("PubMed", {"title": "".join(a.find("ArticleTitle").itertext()), "year": int(yr.group()) if yr else None,
                           "doi": doi, "pmid": art.findtext("MedlineCitation/PMID"), "venue": a.findtext("Journal/Title"),
                           "issn": [e.text for e in a.findall("Journal/ISSN")], "type": "review" if "Review" in types else "article",
                           "authors": authors, "retracted": "Retracted Publication" in types}, dept)


def europepmc():
    rs, cur = [], "*"
    while cur:
        d = fetch_json("https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=core&pageSize=25&query="
                       + urllib.parse.quote(CFG["europepmc_query"]) + "&cursorMark=" + urllib.parse.quote(cur), tries=2, timeout=40)
        page = d["resultList"]["result"] if d else []
        rs += page
        cur = d.get("nextCursorMark") if page and d.get("nextCursorMark") != cur else None
    print("Europe PMC records scanned:", len(rs))
    for r in rs:
        dept, authors = [], []
        for au in (r.get("authorList") or {}).get("author", []):
            n = " ".join(filter(None, [au.get("firstName"), au.get("lastName")])) or au.get("fullName", "")
            if not n: continue
            authors.append(n)
            afs = [x.get("affiliation") for x in (au.get("authorAffiliationDetailsList") or {}).get("authorAffiliation", [])]
            if any(in_department(x) for x in afs): dept.append((n, None))
        j = (r.get("journalInfo") or {}).get("journal") or {}
        types = (r.get("pubTypeList") or {}).get("pubType", [])
        if any("erratum" in t.lower() for t in types): continue
        ty = "preprint" if r.get("source") == "PPR" else "review" if any(t.lower() == "review" for t in types) else "article"
        add("Europe PMC", {"title": r.get("title"), "year": int(r["pubYear"]) if r.get("pubYear") else None, "doi": r.get("doi"),
                           "pmid": r.get("pmid"), "venue": j.get("title"), "issn": [x for x in (j.get("issn"), j.get("essn")) if x],
                           "type": ty, "cited": r.get("citedByCount"), "oa": r.get("isOpenAccess") == "Y", "authors": authors}, dept)


def crossref():
    n = 0
    for q in CFG["crossref_queries"]:
        d = fetch_json("https://api.crossref.org/works?rows=100&query.affiliation=" + urllib.parse.quote(q), tries=3, timeout=50)
        time.sleep(2)
        for r in d["message"]["items"] if d else []:
            n += 1; dept, authors = [], []
            for au in r.get("author", []):
                nm = " ".join(filter(None, [au.get("given"), au.get("family")])) or au.get("name", "")
                authors.append(nm)
                if any(in_department(x.get("name")) for x in au.get("affiliation", [])): dept.append((nm, None))
            ty = {"journal-article": "article", "posted-content": "preprint", "proceedings-article": "conference-paper"}.get(r.get("type"), r.get("type"))
            add("Crossref", {"title": (r.get("title") or [""])[0], "year": (r.get("issued", {}).get("date-parts") or [[None]])[0][0],
                             "doi": r.get("DOI"), "venue": (r.get("container-title") or [None])[0], "issn": r.get("ISSN"), "type": ty,
                             "cited": r.get("is-referenced-by-count"), "authors": authors, "vol": r.get("volume"), "iss": r.get("issue"), "pp": r.get("page")}, dept)
    print("Crossref records scanned:", n)


# ------------------------------------------------------------------ output
def finish():
    sjr = json.loads(gzip.open(D("sjr_quartiles.json.gz")).read()) if os.path.exists(D("sjr_quartiles.json.gz")) else None
    drop = {doi_of(x) for x in (load("exclude.json", {}) or {}).get("dois", [])}
    names = {m["id"]: m for m in MEMBERS}
    topics = [(t["id"], re.compile(t["match"], re.I)) for t in CFG["topics"]]
    out = []
    for w in WORKS:
        if w.get("doi") in drop or not w.get("year"): continue
        q = None
        if sjr:
            for i in w.get("issn") or []:
                s = sjr["q"].get((i or "").replace("-", ""))
                if s:
                    c = s[min(max(int(w["year"]), sjr["from"]), sjr["to"]) - sjr["from"]]
                    if c != "-": q = min(q or 9, int(c))
        who = w.pop("deptnames")
        text = w["title"] + " " + (w.get("topic") or "")
        tp = [i for i, rx in topics if rx.search(w["title"])] or [i for i, rx in topics if rx.search(text)]
        out.append({k: v for k, v in {
            "t": w["title"], "y": int(w["year"]), "d": w.get("date"), "doi": w.get("doi"), "pmid": w.get("pmid"),
            "v": clean(w.get("venue")), "q": q, "ty": w.get("type"), "c": w.get("cited") or 0, "oa": bool(w.get("oa")),
            "r": bool(w.get("retracted")), "a": [[clean(n), who.get(nkey(n))] if who.get(nkey(n)) else [clean(n)] for n in w.get("authors") or []],
            "m": w["dept"], "tp": tp, "i": w.get("inst") or {}, "s": w["src"], "u": w.get("url"), "o": w.get("openalex"),
            "vol": w.get("vol"), "iss": w.get("iss"), "pp": w.get("pp")}.items() if v is not None and v is not False and v != "" and v != {}})
    out.sort(key=lambda p: (p.get("d") or str(p["y"]), p["c"]), reverse=True)
    used = Counter(m for p in out for m in p["m"])
    people = {}
    for pid in used:
        m = names.get(pid)
        best = max(PEOPLE[pid], key=lambda n: (len(n) > 6, PEOPLE[pid][n], len(n)))
        people[pid] = {k: v for k, v in {"en": m["en"] if m else best, "ar": (m or {}).get("ar"), "rank": (m or {}).get("rank"),
                                         "listed": bool(m)}.items() if v}
    data = {"updated": date.today().isoformat(), "site": CFG["site"],
            "topics": [{k: t[k] for k in ("id", "ar", "en")} for t in CFG["topics"]], "people": people, "pubs": out}
    old = load("publications.json")
    if old and len(out) < .9 * len(old["pubs"]):
        sys.exit(f"Only {len(out)} papers against {len(old['pubs'])} before: a source is probably down. Nothing written.")
    json.dump(data, open(D("publications.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("papers:", len(out), "| people:", len(people), "| failed:", sorted(set(FAILED)))


if __name__ == "__main__":
    openalex(); pubmed()
    for w in load("manual_publications.json", []) or []:
        add("Manual", w, [(n, None) for n in w.get("department_authors", [])])
    europepmc(); crossref(); finish()
