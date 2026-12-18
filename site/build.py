#!/usr/bin/env python3
"""Build the gas station project site from the repo.

    python3 site/build.py        -> site/dist/  (index.html = the station, workshop/, try/, sound-test/, .nojekyll)

Adapted from the synths-to-go site generator: same approach, same look. The site is for the prototypes and for
how the place works (owner.md 37), plus option pages for him to choose between: web text with pictures. Four parts:
  try           the hosted prototypes, under the short hand-kept note in site/now.md
  elements      elements.md, then lights.md
  how it works  concepts/05-left-on.md, concepts/controls.md, concepts/00-shared.md, sound.md, architecture.md
  options       concepts/interior/options.md, concepts/distance/options.md, concepts/sign/options.md, concepts/building/options.md, concepts/tower/options.md (each one only if it exists)
It renders those markdown records to HTML, copies the prototypes (the station's page and its modules: core/, elements/) with their
three.js import path fixed (behaviour untouched), and writes one index.html with the data embedded and the viewer (app.html) inline.
Relative URLs only, so it works from a sub-path on GitHub Pages.
Images: the only pictures published are the ones an options.md references (png, svg, jpg, from inside its own concepts/ folder),
copied to options/<name>/ and linked by relative URL; each opens as the file itself. Nothing from inspo/ is ever copied or linked,
and the build fails if any path in the output contains "inspo". The prototype's own paper textures are the only other images.
Needs: Python 3 and the markdown package.
"""
import os, re, json, html, shutil
import markdown

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
GS = os.path.join(ROOT, "design/gas-station")
DIST = os.path.join(HERE, "dist")

# The words the site uses for its parts, in one place.
WORDS = {"workshop": "workshop", "elements": "elements", "how": "how it works", "options": "options"}
NAME = "gas station"
LINE = ""

shutil.rmtree(DIST, ignore_errors=True)
os.makedirs(DIST)

def G(*a): return os.path.join(GS, *a)
def rd(rel): return open(G(rel), encoding="utf-8").read()

# ------------------------------------------------------------------ markdown -> HTML (as on the synths site)
PATHMAP = {}   # path relative to design/gas-station -> "#hash"
def resolve(ref, src):
    p = ref.split("#")[0].strip()
    if not p or p.startswith("http") or "inspo/" in p and not p.endswith(".md"): return None
    cands = [os.path.normpath(os.path.join(os.path.dirname(src or ""), p)), os.path.normpath(p),
             os.path.normpath(os.path.join("concepts", p)), os.path.normpath(re.sub(r"^(\.\./)+|^design/gas-station/", "", p))]
    for c in cands:
        if c in PATHMAP: return PATHMAP[c]
    base = os.path.basename(p)
    hits = [k for k in PATHMAP if os.path.basename(k) == base]
    if len(hits) == 1: return PATHMAP[hits[0]]
    return None

def label_cells(h):
    """data-label on each td from its table's header, so tables can stack on a phone"""
    def table(m):
        t = m.group(0)
        heads = [re.sub(r"<[^>]+>", "", x).strip() for x in re.findall(r"<th[^>]*>(.*?)</th>", t, flags=re.S)]
        def row(r):
            i = [0]
            def td(c):
                lab = heads[i[0]] if i[0] < len(heads) else ""; i[0] += 1
                return f'<td data-label="{html.escape(lab)}"' + c.group(1) + ">"
            return re.sub(r"<td([^>]*)>", td, r.group(0))
        return re.sub(r"<tr>.*?</tr>", row, t, flags=re.S)
    return re.sub(r"<table>.*?</table>", table, h, flags=re.S)

LIST_RE = re.compile(r"^\s*([-*+]|\d+[.)])\s")
def loosen_lists(text):
    """Python-Markdown needs a blank line before a list; GitHub doesn't. Add one so lists render as lists."""
    out, fence, prev = [], False, ""
    for line in text.splitlines():
        if line.lstrip().startswith("```"): fence = not fence
        if (not fence and LIST_RE.match(line) and prev.strip() and not LIST_RE.match(prev)
                and not prev.startswith(("|", "    ", "\t")) and not prev.lstrip().startswith(">")):
            out.append("")
        out.append(line); prev = line
    return "\n".join(out)

def md(text, src=None, pictures=None):
    """pictures: a function (src, alt) -> html, used only for option pages; everywhere else images show their words only"""
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    h = markdown.markdown(loosen_lists(text), extensions=["tables", "fenced_code", "sane_lists"])
    if pictures:
        def img(m):
            a = dict(re.findall(r'(\w+)="([^"]*)"', m.group(0)))
            return pictures(html.unescape(a.get("src", "")), html.unescape(a.get("alt", "")))
        h = re.sub(r"<img [^>]*>", img, h)
    else:   # other records embed no images; if one ever does, show its words only (inspiration images are never published)
        h = re.sub(r"<img [^>]*?alt=\"([^\"]*)\"[^>]*>", lambda m: f'<span class="ref">[image: {m.group(1)}]</span>', h)
        h = re.sub(r"<img [^>]*>", '<span class="ref">[image]</span>', h)
    def link(m):
        href, inner = m.group(1), m.group(2)
        if href.startswith("http"): return f'<a class="u" href="{href}" rel="noopener" target="_blank">{inner}</a>'
        r = resolve(href, src)
        return f'<a class="u" href="{r}">{inner}</a>' if r else f'<span class="ref">{inner}</span>'
    h = re.sub(r'<a href="([^"]*)">(.*?)</a>', link, h, flags=re.S)
    def code(m):
        r = resolve(html.unescape(m.group(1)), src)
        return f'<a href="{r}"><code>{m.group(1)}</code></a>' if r else m.group(0)
    h = re.sub(r"<code>([^<\s]*?\.(?:md|png))</code>", code, h)
    h = re.sub(r"(?<![\"'>=/\w])(https?://[^\s<)\"']+[^\s<)\"'.,;:])", r'<a class="u" href="\1" rel="noopener" target="_blank">\1</a>', h)
    h = label_cells(h)
    return h.replace("<table>", '<div class="tbl"><table>').replace("</table>", "</table></div>")

def sections(text):
    """split a doc into (heading, markdown) chunks at ## headings; preamble first"""
    parts, cur, head = [], [], None
    for line in text.splitlines():
        if line.startswith("## "):
            parts.append((head, "\n".join(cur))); cur, head = [], line[3:].strip()
        else: cur.append(line)
    parts.append((head, "\n".join(cur)))
    return [(h, b) for h, b in parts if (h or b.strip())]

def h1(t):
    m = re.search(r"^# (.+)$", t, flags=re.M); return m.group(1).strip() if m else ""
def plain(s): return re.sub(r"[*`_]", "", s)
# ------------------------------------------------------------------ the records the site shows (everything else stays in the repo)
PAGES = [("elements", "elements.md", "#elements", ""), ("lights", "lights.md", "#lights", ""),
         ("concept", "concepts/05-left-on.md", "#how", "the concept"),
         ("controls", "concepts/controls.md", "#how-controls", "moving and looking"),
         ("place", "concepts/00-shared.md", "#how-place", "the shared place"),
         ("sound", "sound.md", "#how-sound", "sound"),
         ("built", "architecture.md", "#how-built", "how it's built")]
PAGES = [p for p in PAGES if os.path.isfile(G(p[1]))]
for key, rel, route, tab in PAGES: PATHMAP[os.path.normpath(rel)] = route
docs = {}
for key, rel, route, tab in PAGES:
    t = rd(rel)
    docs[key] = {"title": plain(h1(t)) or rel, "tab": tab, "route": route, "html": md(t, src=rel), "jump": [plain(h) for h, _ in sections(t) if h][:40]}

# ------------------------------------------------------------------ option pages: web text with pictures, to choose between
# Each is an options.md in its own concepts/ folder, with its pictures beside it. A page appears when its file exists and is
# skipped silently when it doesn't. Only pictures inside that folder, png/svg/jpg, are copied (to options/<key>/); the URL is
# rewritten to that relative path. Anything else (another folder, inspo/, a missing file, a web address) shows its words only.
# Answered pages (distance, building, tower, near and far, the night, the grain) are not published: their pictures were most of the
# site's weight. They stay in the repo. Streetlights stays because the owner has not answered it (owner.md after 59).
OPTION_PAGES = [("interior", "concepts/interior", "interior plans"), ("sign", "concepts/sign", "the sign"),
                ("streetlights", "concepts/streetlights", "streetlights")]
PIC_EXT = (".png", ".svg", ".jpg", ".jpeg")
options = []
for key, folder, title in OPTION_PAGES:
    src_md = G(folder, "options.md")
    if not os.path.isfile(src_md): continue
    base = os.path.realpath(G(folder))
    def pictures(src, alt, key=key, base=base, folder=folder):
        f = os.path.realpath(os.path.join(base, src.split("#")[0].split("?")[0]))
        ok = (not re.match(r"[a-z]+:|//", src) and f.startswith(base + os.sep) and f.lower().endswith(PIC_EXT)
              and "inspo" not in f.lower() and os.path.isfile(f))
        if not ok: return f'<span class="ref">[picture: {html.escape(alt)}]</span>'
        rel = os.path.relpath(f, base).replace(os.sep, "/")
        out = os.path.join(DIST, "workshop", "options", key, rel)
        os.makedirs(os.path.dirname(out), exist_ok=True); shutil.copyfile(f, out)
        url = f"options/{key}/{rel}"
        return f'<a class="pic" href="{html.escape(url)}"><img src="{html.escape(url)}" alt="{html.escape(alt)}" loading="lazy"></a>'
    t = rd(folder + "/options.md")
    if re.search(r"\bsheets?\b", t, flags=re.I): print(f"WARNING: {folder}/options.md uses the word 'sheet'; the owner never wants it on the site")
    options.append({"key": key, "tab": title, "route": "#options" if not options else "#options-" + key, "key_route": "#options-" + key,
                    "title": plain(h1(t)) or title, "html": md(t, src=folder + "/options.md", pictures=pictures),
                    "jump": [plain(h) for h, _ in sections(t) if h][:40]})
if options: options[0]["route"] = "#options"

# ------------------------------------------------------------------ the site opens on the station; one small "workshop" link leads to the rest
# The link is added here, when the page is copied, so the station's own index.html stays as it is. It is a few words in the top
# left corner in the page's own type, one line of CSS. "../workshop/" is right both from try/ and from the root (where the page
# is served with <base href="try/">, so its files are loaded from try/ and not copied twice).
WORKSHOP_LINK = ('<style>#workshop{position:fixed;left:10px;top:calc(8px + env(safe-area-inset-top,0px));z-index:3;font:11px/1.9 "Courier 10 Pitch","Courier New",monospace;'
                 'color:#c9c3b6;background:rgba(20,19,18,.8);text-decoration:none;padding:2px 8px;touch-action:manipulation;-webkit-touch-callout:none}#workshop:hover{text-decoration:underline}</style>\n'
                 '<a id="workshop" href="../workshop/">workshop</a>\n')
def with_workshop_link(page):
    assert page.count('<div id="dbg">') == 1, "the station's index.html has changed: site/build.py adds the workshop link before its #dbg line"
    return page.replace('<div id="dbg">', WORKSHOP_LINK + '<div id="dbg">')

# ------------------------------------------------------------------ the prototypes (copied; import path fixed; behaviour untouched)
OLD_IMPORT = "'../ink-is-shadow/vendor/three.module.min.js'"
protos = []
PROTO = "sketches/place"
if os.path.isfile(G(PROTO, "index.html")):
    WALK = os.path.join(DIST, "try")
    os.makedirs(os.path.join(WALK, "vendor")); os.makedirs(os.path.join(WALK, "paper"))
    # the prototype is plain ES modules, no build step: index.html (markup and a boot line), strokes.js, core/*.js and elements/*.js.
    # three.js is imported in one place, core/three.js, and that one line is pointed at the copy in try/vendor/.
    PROTO_THREE = "'../../ink-is-shadow/vendor/three.module.min.js'"
    mods = ["index.html", "strokes.js"] + [d + "/" + f for d in ("core", "elements") for f in sorted(os.listdir(G(PROTO, d))) if f.endswith(".js")]
    srcs = {f: rd(PROTO + "/" + f) for f in mods}
    assert srcs.get("core/three.js", "").count(PROTO_THREE) == 1 and sum(s.count("three.module.min.js") for s in srcs.values()) == 1, \
        "the station prototype's three.js import has changed: it should be the one line in core/three.js (fix PROTO_THREE in site/build.py)"
    srcs["core/three.js"] = srcs["core/three.js"].replace(PROTO_THREE, "'../vendor/three.module.min.js'")
    # the panel of dials is a separate tool, tools/controls/ at the root of the repository: imported in one place, core/tuning.js
    PROTO_TOOL = "'../../../../../tools/controls/controls.js'"
    assert srcs.get("core/tuning.js", "").count(PROTO_TOOL) == 1, "the station prototype's import of the control tool has changed (fix PROTO_TOOL in site/build.py)"
    srcs["core/tuning.js"] = srcs["core/tuning.js"].replace(PROTO_TOOL, "'../tools/controls.js'")
    # the trial of DialKit: tools/dialkit/ (adapter.js and its vendor/ folder), imported in one place, core/tuning.js, behind a switch
    PROTO_DK = "'../../../../../tools/dialkit/adapter.js'"
    assert srcs["core/tuning.js"].count(PROTO_DK) == 1, "the station prototype's import of the DialKit adapter has changed (fix PROTO_DK in site/build.py)"
    srcs["core/tuning.js"] = srcs["core/tuning.js"].replace(PROTO_DK, "'../tools/dialkit/adapter.js'")
    for f, s in srcs.items():   # the build stops if the prototype starts loading a file that isn't copied
        refs = re.findall(r"""^\s*(?:(?:import|export)\b[^'"\n;]*?\bfrom|import)\s*['"]([^'"]+)['"]|\bimport\(\s*['"]([^'"]+)['"]""", s, flags=re.M) if f.endswith(".js") else re.findall(r"""(?:src|href)=["'](?!#|https?:)([^"']+)["']""", s)
        for r in refs:
            if isinstance(r, tuple): r = r[0] or r[1]
            want = os.path.normpath(os.path.join(os.path.dirname(f), r)).replace(os.sep, "/")
            assert want in srcs or want in ("vendor/three.module.min.js", "tools/controls.js", "tools/dialkit/adapter.js"), f"the station prototype's {f} loads {r}, which site/build.py doesn't copy"
    ROOT_STATION = None   # the same page, for the site's address itself (written below, once the workshop's old addresses are known)
    for f, s in srcs.items():
        os.makedirs(os.path.dirname(os.path.join(WALK, f)), exist_ok=True)
        if f == "index.html":
            ROOT_STATION = s
            s = with_workshop_link(s)
        open(os.path.join(WALK, f), "w", encoding="utf-8").write(s)
    page = srcs["core/routes.js"]   # where the page routes its plain #names (the views and hours below are read from it)
    shutil.copyfile(G("sketches/ink-is-shadow/vendor/three.module.min.js"), os.path.join(WALK, "vendor", "three.module.min.js"))
    os.makedirs(os.path.join(WALK, "tools")); shutil.copyfile(os.path.join(ROOT, "tools", "controls", "controls.js"), os.path.join(WALK, "tools", "controls.js"))
    shutil.copytree(os.path.join(ROOT, "tools", "dialkit"), os.path.join(WALK, "tools", "dialkit"), ignore=shutil.ignore_patterns("README.md"))   # served from try/, which the root page also loads from (<base href="try/">)
    for f in sorted(os.listdir(G(PROTO, "paper"))):
        if f.endswith(".png"): shutil.copyfile(G(PROTO, "paper", f), os.path.join(WALK, "paper", f))
    # the folder used to be walk/: old links still work, name after the # included
    os.makedirs(os.path.join(DIST, "walk"))
    open(os.path.join(DIST, "walk", "index.html"), "w", encoding="utf-8").write(
        '<!doctype html><meta charset="utf-8"><title>moved</title><script>location.replace("../try/" + location.hash)</script><a href="../try/">The prototype has moved here.</a>\n')
    # its views and hours, read from how the page itself routes its plain #names (so a new view shows up here by itself)
    m = re.search(r"VIEWS = \[([^\]]*)\]", page)
    names = re.findall(r"'([a-z]+)'", m.group(1)) if m else []
    m = re.search(r"HASH\.find\(h => \[([^\]]*)\]", page)
    hours = re.findall(r"'([a-z]+)'", m.group(1)) if m else []
    m = re.search(r"TEAM \? undefined : '([a-z]+)'", page)
    first = m.group(1) if m else None
    names.sort(key=lambda n: n != first)
    m = re.search(r"^// Views, by name after the #:(.*)$", page, flags=re.M)     # its own words for each view
    said = dict(re.findall(r"([a-z]+) \(([^)]*)\)", m.group(1))) if m else {}
    protos.append({"key": "station", "title": "the station", "href": "../try/",
                   "line": "The place in 3D. Swipe to look, pinch to move, tap to go.", "views": [], "hours": []})
# (the controls test page is no longer published: its controls are built into the station)

# the sound test page: one file, copied as it is. Recordings dropped in a sounds/ folder beside it (its README's slots) go with it
ST = "sketches/sound-test"
if os.path.isfile(G(ST, "index.html")) and protos:
    spage = rd(ST + "/index.html")
    assert not re.search(r"""(?:<script[^>]*\ssrc|<link[^>]*\shref|<img[^>]*\ssrc)=["'](?!#|https?:|data:)|\bfrom\s+['"]\.|\bimport\s*\(?['"]""", spage), "the sound test page now loads other files: copy them in site/build.py"
    os.makedirs(os.path.join(DIST, "sound-test"))
    open(os.path.join(DIST, "sound-test", "index.html"), "w", encoding="utf-8").write(spage)
    if os.path.isdir(G(ST, "sounds")):
        os.makedirs(os.path.join(DIST, "sound-test", "sounds"))
        for f in sorted(os.listdir(G(ST, "sounds"))):
            if f.lower().endswith((".m4a", ".mp3", ".wav")): shutil.copyfile(G(ST, "sounds", f), os.path.join(DIST, "sound-test", "sounds", f))
    protos.append({"key": "sound", "title": "The sound test page", "href": "../sound-test/",
                   "line": "Generated stand-in sounds. Tap Sound on.", "views": [], "hours": []})

# ------------------------------------------------------------------ elements you can turn round (owner.md 38)
# The station prototype is getting a view of one element at a time, by plain hash (try/#view-pump). The hashes that
# exist are listed in concepts/look-notes.md; every "#view-name" written there is picked up. A view goes under the
# element whose heading has that name in it ("## 1. Pump (two of them)" for view-pump); for a name that doesn't
# match a heading, add it to ELEMENT_VIEWS. A hash the prototype itself doesn't mention is left out, so nothing
# is embedded before it works. No views, no notes file: the page is simply the list.
ELEMENT_VIEWS = {}   # "view-name": "words from the element's heading", only for names that don't match by themselves
NOTES = os.environ.get("GAS_LOOK_NOTES") or G("concepts/look-notes.md")   # the variable is for trying it before the notes exist
found = list(dict.fromkeys(re.findall(r"#(view-[a-z0-9-]+)", open(NOTES, encoding="utf-8").read()))) if os.path.isfile(NOTES) else []
proto_src = "\n".join(srcs.values()) if protos else ""   # the whole prototype: index.html and every module
embedded = []
if "elements" in docs:
    def place(m):
        title = re.sub(r"<[^>]+>", "", m.group(2)).lower()
        for v in found:
            name = v[len("view-"):]
            want = ELEMENT_VIEWS.get(v, name.replace("-", " ")).lower()
            known = re.search(r"\bview\b", proto_src) and (os.environ.get("GAS_LOOK_NOTES") or re.search(rf"['\"`#-]{re.escape(name)}\b", proto_src))
            if v not in embedded and known and re.search(rf"\b{re.escape(want)}", title):
                embedded.append(v)
                return (m.group(0) + f'<div class="embed" data-src="../try/#{v}"><div class="frame"></div>'
                        f'<p class="embedbar"><button type="button">Tap to turn it and zoom</button><a class="u" href="../try/#{v}">open full screen</a></p></div>')
        return m.group(0)
    docs["elements"]["html"] = re.sub(r"<h2>(\d+)\.\s*(.*?)</h2>", place, docs["elements"]["html"])

# ------------------------------------------------------------------ the note at the top of the first page (hand-kept: site/now.md), as it is
note = md(open(os.path.join(HERE, "now.md"), encoding="utf-8").read())

data = {"project": {"name": NAME, "line": LINE}, "words": WORDS, "note": note, "protos": protos, "docs": docs, "options": options}
tpl = open(os.path.join(HERE, "app.html"), encoding="utf-8").read()
js = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
os.makedirs(os.path.join(DIST, "workshop"), exist_ok=True)
open(os.path.join(DIST, "workshop", "index.html"), "w", encoding="utf-8").write(tpl.replace("/*DATA*/", js))
# the address itself: the station. Addresses the site used to have at the root (/#workshop, /#elements, /#how-sound ...) go to the workshop.
old = sorted({"workshop", "elements", "lights", "how", "concept", "options"} | {d["route"][1:] for d in docs.values()} | {o[k][1:] for o in options for k in ("route", "key_route")})
if protos:
    redirect = ('<script>if (' + json.dumps(old) + '.indexOf(decodeURIComponent(location.hash.slice(1))) >= 0) location.replace("../workshop/" + location.hash);</script>\n')
    head = ROOT_STATION.replace('<title>', '<base href="try/">\n' + redirect + '<title>', 1)
    open(os.path.join(DIST, "index.html"), "w", encoding="utf-8").write(with_workshop_link(head))
open(os.path.join(DIST, ".nojekyll"), "w").close()

# safety: the only pictures in the output are the prototype's paper textures and the options pictures copied above
bad = [os.path.join(dp, f) for dp, _, fs in os.walk(DIST) for f in fs
       if f.lower().endswith((".jpg", ".jpeg", ".webp", ".gif", ".png", ".svg"))
       and os.sep + os.path.join("try", "paper") not in dp and os.sep + "options" + os.sep not in dp + os.sep]
assert not bad, f"unexpected images in the output: {bad}"
# HARD RULE: nothing from inspo/ is ever published, by path or by link
inspo = [os.path.join(dp, f) for dp, ds, fs in os.walk(DIST) for f in ds + fs if "inspo" in f.lower() or "inspo" in os.path.relpath(dp, DIST).lower()]
assert not inspo, f"inspo/ must never be published, but the output has: {inspo}"
assert not re.search(r"(?:src|href)=\\?[\"'][^\"']*inspo", js), "a link to inspo/ is in the page data"
tot = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(DIST) for f in fs)
print(f"prototypes {len(protos)} · pages {len(docs)} · elements in 3D {len(embedded)} · {tot/1048576:.1f} MiB -> {os.path.relpath(DIST, ROOT)}/")
