#!/usr/bin/env python3
"""Refresh the static bibliography from Li Yuan's DBLP and ORCID profiles."""
import html
import json
import re
import sys
import time
import unicodedata
import urllib.request
import urllib.error
from pathlib import Path
from urllib.parse import quote
from xml.etree import ElementTree as ET

PID = "98/4583-7"
ORCID = "0000-0002-2120-5588"
DEST = Path(__file__).resolve().parents[1] / "data" / "dblp.js"
PREFIX = "window.DBLP_PAPERS = "
# These manuscripts were retitled for publication. Keep the peer-reviewed record.
SUPERSEDED = {
    "2501-02807", "2509-09666", "2401-03403", "2407-15187", "2312-13271",
    "2104-10858", "2010-08365", "2010-10007", "1908-00347", "1909-11723",
}
VENUES = {
    "CoRR": "arXiv",
    "IEEE Trans. Pattern Anal. Mach. Intell.": "IEEE TPAMI",
    "IEEE Trans. Multim.": "IEEE TMM",
    "IEEE Trans. Vis. Comput. Graph.": "IEEE TVCG",
    "IEEE Trans. Circuits Syst. Video Technol.": "IEEE TCSVT",
    "IEEE Trans. Neural Networks Learn. Syst.": "IEEE TNNLS",
    "IEEE Trans. Medical Imaging": "IEEE TMI",
    "IEEE Trans. Artif. Intell.": "IEEE TAI",
    "IEEE Trans Autom. Sci. Eng.": "IEEE TASE",
    "IEEE Trans. Cogn. Dev. Syst.": "IEEE TCDS",
    "Int. J. Comput. Vis.": "IJCV",
    "Nat. Comput. Sci.": "Nature Computational Science",
    "Comput. Vis. Media": "Computational Visual Media",
    "ACM Multimedia": "ACM MM",
}


def get(url):
    request = urllib.request.Request(url, headers={
        "User-Agent": "LiYuan-Publications/1.0 (+https://yuanli2333.github.io/)"
    })
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=16) as response:
                buf = response.read(12_000_001)
                if len(buf) > 12_000_000:
                    raise ValueError("response too large")
                if buf.strip().lower().startswith(b"<!doctype html"):
                    raise ValueError("expected public metadata, got an HTML page")
                return buf
        except (urllib.error.URLError, TimeoutError, ConnectionError) as exc:
            if attempt == 2 or getattr(exc, "code", None) in (400, 401, 403, 404, 429):
                raise
            time.sleep(2 ** attempt)


def key(title):
    normalized = "".join(c for c in unicodedata.normalize("NFKC", title).casefold() if c.isalnum())
    # Earlier and final titles of the same manuscripts.
    return normalized.replace("uniworldviewlargebaseline", "univiewlargebaseline").replace(
        "wiseaworldknowledgeinformed", "wiseworldknowledgeinformed")


def clean(text):
    return " ".join(html.unescape(text).split())


def parse_dblp(raw):
    # Legacy DBLP XML may use named entities from its DTD. Resolve only known
    # character names, without loading an external DTD.
    xml = re.sub(r"&(?!amp;|lt;|gt;|apos;|quot;)([A-Za-z]+\d*);",
                 lambda m: html.unescape(m.group()), raw.decode("utf-8"))
    root = ET.fromstring(xml)
    if root.tag != "dblpperson" or root.get("pid") != PID:
        raise ValueError("not the expected DBLP profile")
    rows = []
    for paper in root.findall("./r/*"):
        record = paper.get("key", "")
        if paper.tag not in {"article", "inproceedings", "incollection"}:
            continue
        if record.removeprefix("journals/corr/abs-") in SUPERSEDED:
            continue
        byline = paper.findall("author")
        if not any(a.get("pid") == PID or a.text == "Li Yuan 0007" for a in byline):
            continue
        authors = [re.sub(r" \d{4}$", "", clean(a.text or "")) for a in byline]
        venue = paper.findtext("booktitle") or paper.findtext("journal") or ""
        venue = re.sub(r" \(\d+\)$", "", venue)
        title = paper.find("title")
        if title is None or not venue or not record or not paper.findtext("year"):
            continue
        link = "https://dblp.org/rec/" + quote(record, safe="/-._")
        if venue == "CoRR" and re.fullmatch(r"abs/\d{4}\.\d+", paper.findtext("volume", "")):
            link = "https://arxiv.org/" + paper.findtext("volume")
        rows.append(dict(title=clean("".join(title.itertext())).rstrip("."),
                         authors=authors, venue=VENUES.get(venue, venue),
                         year=int(paper.findtext("year")), url=link))
    # Never substitute a name match, sparse profile or authentication page.
    if len(rows) < 100 or not all(any(p["title"].lower().startswith(t) for p in rows)
                                  for t in ("volo:", "languagebind:", "video-llava:")):
        raise ValueError("DBLP profile did not pass identity and completeness checks")
    return rows


def crossref(doi, title, year, venue):
    time.sleep(1)
    data = json.loads(get("https://api.crossref.org/works/" + quote(doi, safe="/")))["message"]
    if data["DOI"].lower() != doi.lower() or key(data["title"][0]) != key(title):
        raise ValueError("Crossref DOI or title mismatch")
    authors = [clean(a.get("name") or (a.get("given", "") + " " + a.get("family", "")))
               for a in data["author"]]
    if "Li Yuan" not in authors:
        raise ValueError("no exact author match")
    venue = venue or data["container-title"][0]
    return dict(title=title, authors=authors, venue=venue, year=year, url="https://doi.org/" + doi)


def supplement(index, raw, resolve=crossref):
    root = ET.fromstring(raw)
    if root.get("path") != f"/{ORCID}/works" or not root.findall(".//{*}work-summary"):
        raise ValueError("not the expected ORCID profile")
    for work in root.findall(".//{*}work-summary"):
        if work.findtext("{*}type") not in {"journal-article", "conference-paper", "book-chapter"}:
            continue
        title = clean(work.findtext("{*}title/{*}title", ""))
        year = work.findtext("{*}publication-date/{*}year", "")
        doi = next((e.findtext("{*}external-id-value", "") for e in
                    work.findall("{*}external-ids/{*}external-id")
                    if e.findtext("{*}external-id-type") == "doi"
                    and e.findtext("{*}external-id-relationship") == "self"), "")
        if not title or not year.isdigit() or not re.fullmatch(r"10\.\d{4,9}/[^\s<>]+", doi):
            continue
        k = key(title)
        if k in index and index[k]["venue"] != "arXiv":
            continue
        try:
            index[k] = resolve(doi, title, int(year), clean(work.findtext("{*}journal-title", "")))
        except Exception as exc:
            print(f"Skipped unverified DOI {doi}: {exc}", file=sys.stderr)


def merge(previous, rows):
    index = {}
    for p in [*previous, *rows]:
        k = key(p["title"])
        if k not in index or (index[k]["venue"] == "arXiv" and p["venue"] != "arXiv"):
            index[k] = p
    return index


def save(index):
    papers = sorted(index.values(), key=lambda p: (-p["year"], p["venue"] == "arXiv",
                                                   p["title"].casefold()))
    if len(papers) < 100 or any("Li Yuan" not in p["authors"] or not p["title"] or
                                not p["url"].startswith("https://") for p in papers):
        raise ValueError("invalid or empty bibliography")
    content = PREFIX + "[\n" + ",\n".join(
        "  " + json.dumps(p, ensure_ascii=False) for p in papers) + "\n];\n"
    DEST.parent.mkdir(exist_ok=True)
    if not DEST.exists() or DEST.read_text(encoding="utf-8") != content:
        tmp = DEST.with_suffix(".tmp")
        tmp.write_text(content, encoding="utf-8")
        tmp.replace(DEST)
    print(f"{len(papers)} publications")


def main():
    previous = []
    if DEST.exists():
        previous = json.loads(DEST.read_text(encoding="utf-8").removeprefix(PREFIX).rstrip().removesuffix(";"))
    fresh = []
    for host in ("dblp.org", "dblp.uni-trier.de"):
        try:
            fresh = parse_dblp(get(f"https://{host}/pid/{PID}.xml"))
            break
        except Exception as exc:
            print(f"DBLP ({host}) unavailable: {exc}", file=sys.stderr)
    index = merge(previous, fresh)
    try:
        supplement(index, get(f"https://pub.orcid.org/v3.0/{ORCID}/works"))
    except Exception as exc:
        if not fresh:
            raise RuntimeError("Both feeds failed; kept local copy") from exc
        print(f"ORCID unavailable: {exc}", file=sys.stderr)
    save(index)


if __name__ == "__main__":
    main()
