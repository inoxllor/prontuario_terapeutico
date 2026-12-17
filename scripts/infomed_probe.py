#!/usr/bin/env python3
"""Read-only INFOMED connectivity and form-discovery probe.

This deliberately does not submit searches or download documents. It records the
live public entry points, HTML forms, input names and links needed to implement a
polite, authorized crawler without guessing undocumented endpoints.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import time
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from datetime import datetime, timezone

BASE = "https://extranet.infarmed.pt/INFOMED-fo/"
TARGETS = {
    "home": BASE,
    "advanced_search": urljoin(BASE, "pesquisa-avancada.xhtml"),
    "guide": urljoin(BASE, "guia-condicoes-utilizacao.xhtml"),
}

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.forms, self.links, self.inputs = [], [], []
        self._form = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "form":
            self._form = {"action": a.get("action", ""), "method": a.get("method", "get").lower(),
                          "id": a.get("id"), "name": a.get("name")}
            self.forms.append(self._form)
        elif tag in ("input", "select", "button", "textarea") and self._form is not None:
            self.inputs.append({"tag": tag, "name": a.get("name"), "type": a.get("type"),
                                "id": a.get("id"), "value": a.get("value"),
                                "form": self._form.get("id") or self._form.get("name")})
        elif tag == "a" and a.get("href"):
            self.links.append({"href": a["href"], "title": a.get("title"), "id": a.get("id")})
    def handle_endtag(self, tag):
        if tag == "form":
            self._form = None

def fetch(url, timeout):
    req = Request(url, headers={"User-Agent": "SITE-PRONTUARIO-InfomedProbe/0.1 (authorized research)",
                                "Accept": "text/html,application/xhtml+xml"})
    with urlopen(req, timeout=timeout) as response:
        body = response.read()
        charset = response.headers.get_content_charset() or "utf-8"
        return response.status, response.geturl(), response.headers.get("Content-Type", ""), body.decode(charset, "replace")

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--delay", type=float, default=1.5, help="seconds between requests (default: 1.5)")
    ap.add_argument("--timeout", type=int, default=30)
    ap.add_argument("--output", default="-", help="JSON output path, or - for stdout")
    args = ap.parse_args()
    if args.delay < 1 or args.timeout < 1:
        ap.error("delay must be >= 1 second and timeout >= 1")
    report = {"source": BASE, "checked_at_utc": datetime.now(timezone.utc).isoformat(),
              "mode": "read-only; no form submissions; no document downloads", "pages": {}}
    for index, (key, url) in enumerate(TARGETS.items()):
        if index:
            time.sleep(args.delay)
        try:
            status, final_url, content_type, html = fetch(url, args.timeout)
            parser = PageParser()
            parser.feed(html)
            # Keep only useful RCM/document links; never persist session identifiers.
            doc_links = []
            for link in parser.links:
                target = urljoin(final_url, link["href"])
                text = " ".join(str(x or "") for x in link.values()).lower()
                if any(term in text for term in ("rcm", "resumo", "documento", "ficha", "pdf")):
                    parsed = urlparse(target)
                    doc_links.append({"url": parsed._replace(query="", fragment="").geturl(),
                                      "label": link.get("title"), "id": link.get("id")})
            report["pages"][key] = {"status": status, "final_url": urlparse(final_url)._replace(query="", fragment="").geturl(),
                "content_type": content_type, "bytes": len(html.encode("utf-8")),
                "forms": parser.forms, "fields": parser.inputs, "document_links": doc_links,
                "jsf_detected": bool(re.search(r"javax\\.faces|jakarta\\.faces|jsf", html, re.I))}
        except (HTTPError, URLError, TimeoutError, OSError) as exc:
            report["pages"][key] = {"error": f"{type(exc).__name__}: {exc}"}
    output = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output == "-":
        print(output)
    else:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(output + "\n")
    if any("status" not in p or p["status"] >= 400 for p in report["pages"].values()):
        return 2
    return 0

if __name__ == "__main__":
    sys.exit(main())
