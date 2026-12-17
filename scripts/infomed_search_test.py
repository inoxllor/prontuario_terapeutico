#!/usr/bin/env python3
"""One-query, read-only INFOMED JSF form test. No document downloads."""
from __future__ import annotations

import argparse
import json
import re
import sys
import hashlib
import time
from datetime import datetime, timezone
from http.cookiejar import CookieJar
from html.parser import HTMLParser
from urllib.parse import urlencode, urljoin, urlparse, urlunparse
from urllib.request import HTTPCookieProcessor, Request, build_opener

BASE = "https://extranet.infarmed.pt/INFOMED-fo/"
SEARCH = urljoin(BASE, "pesquisa-avancada.xhtml")
UA = "SITE-PRONTUARIO-InfomedAuthorizedTest/0.1"

class FormParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.forms, self.fields = [], []
        self.form = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "form":
            self.form = {"action": a.get("action", ""), "method": a.get("method", "get").lower(),
                         "id": a.get("id"), "name": a.get("name")}
            self.forms.append(self.form)
        elif self.form and tag in ("input", "select", "button", "textarea"):
            self.fields.append({"tag": tag, "name": a.get("name"), "type": a.get("type"),
                                "value": a.get("value", ""), "form": self.form.get("id")})
    def handle_endtag(self, tag):
        if tag == "form":
            self.form = None

class ResultParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows, self.links = [], []
        self.row, self.cell = None, None
        self._link = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "tr":
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []
        elif tag == "a" and (a.get("href") or a.get("onclick")):
            self._link = {"href": a.get("href", ""), "onclick": a.get("onclick", ""),
                          "title": a.get("title", ""), "id": a.get("id", "")}
    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)
        if self._link is not None:
            self._link.setdefault("text", "")
            self._link["text"] += data
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None and self.row is not None:
            self.row.append(" ".join(" ".join(self.cell).split()))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            if any(self.row):
                self.rows.append(self.row)
            self.row = None
        elif tag == "a" and self._link is not None:
            self.links.append(self._link)
            self._link = None

def clean_url(value: str, base: str) -> str:
    absolute = urljoin(base, value)
    p = urlparse(absolute)
    path = re.sub(r";jsessionid=[^/?;]+", "", p.path, flags=re.I)
    return urlunparse((p.scheme, p.netloc, path, "", "", ""))

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dci", default="paracetamol")
    ap.add_argument("--delay", type=float, default=1.5)
    ap.add_argument("--timeout", type=int, default=45)
    ap.add_argument("--output", default="-")
    ap.add_argument("--download-first-rcm", action="store_true")
    ap.add_argument("--rcm-output", default="infomed-rcm-test.pdf")
    args = ap.parse_args()
    if args.delay < 1 or args.timeout < 1 or not args.dci.strip():
        ap.error("delay >= 1, timeout >= 1 and a non-empty DCI are required")

    jar = CookieJar()
    opener = build_opener(HTTPCookieProcessor(jar))
    headers = {"User-Agent": UA, "Accept": "text/html,application/xhtml+xml"}
    req = Request(SEARCH, headers=headers)
    with opener.open(req, timeout=args.timeout) as response:
        html = response.read().decode(response.headers.get_content_charset() or "utf-8", "replace")
        page_url = response.geturl()
    form_parser = FormParser()
    form_parser.feed(html)
    form = next((f for f in form_parser.forms if f.get("id") == "mainForm"), None)
    if not form:
        raise RuntimeError("mainForm not found; INFOMED page structure changed")
    payload = []
    for field in form_parser.fields:
        name = field.get("name")
        if field.get("form") != "mainForm" or not name:
            continue
        if name == "mainForm:dci_input":
            value = args.dci.strip()
        elif name == "mainForm:btnDoSearch":
            value = ""
        elif field["tag"] == "button":
            continue
        else:
            value = field.get("value") or ""
        payload.append((name, value))
    if not any(k == "javax.faces.ViewState" for k, _ in payload):
        raise RuntimeError("JSF ViewState missing; refusing to submit stale/incomplete form")
    action = urljoin(page_url, form["action"])
    body = urlencode(payload).encode()
    post_headers = dict(headers)
    post_headers.update({"Content-Type": "application/x-www-form-urlencoded",
                         "Referer": page_url, "Origin": "https://extranet.infarmed.pt"})
    post = Request(action, data=body, headers=post_headers, method="POST")
    time.sleep(args.delay)
    with opener.open(post, timeout=args.timeout) as response:
        result_html = response.read().decode(response.headers.get_content_charset() or "utf-8", "replace")
        result_url = response.geturl()
        status = response.status

    parser = ResultParser()
    parser.feed(result_html)
    safe_links = []
    for link in parser.links:
        link["href"] = clean_url(link.get("href", ""), result_url) if link.get("href") else ""
        link["onclick"] = re.sub(r";?jsessionid=[^'\\"]+", "", link.get("onclick", ""), flags=re.I)
        safe_links.append(link)

    document = None
    if args.download_first_rcm:
        # Select only the RCM command for the first returned medicine row.
        rcm_link = next((x for x in parser.links
                         if "pesqAvancadaDatableRcmIcon" in (x.get("id") or "")), None)
        if not rcm_link:
            raise RuntimeError("No RCM command found in the first results page")
        current_form = FormParser()
        current_form.feed(result_html)
        main_form = next((x for x in current_form.forms if x.get("id") == "mainForm"), None)
        if not main_form:
            raise RuntimeError("mainForm missing from results; refusing document action")
        click_payload = []
        has_view_state = False
        for field in current_form.fields:
            name = field.get("name")
            if field.get("form") != "mainForm" or not name:
                continue
            if name == "javax.faces.ViewState":
                has_view_state = True
            if field["tag"] == "button":
                continue
            click_payload.append((name, field.get("value") or ""))
        if not has_view_state:
            raise RuntimeError("Fresh JSF ViewState missing; refusing document action")
        click_payload.append((rcm_link["id"], rcm_link["id"]))
        click_action = urljoin(result_url, main_form["action"])
        time.sleep(args.delay)
        click_request = Request(click_action, data=urlencode(click_payload).encode(),
            headers={**post_headers, "Referer": result_url}, method="POST")
        with opener.open(click_request, timeout=args.timeout) as response:
            pdf_bytes = response.read()
            doc_type = response.headers.get("Content-Type", "")
            disposition = response.headers.get("Content-Disposition", "")
            doc_status = response.status
            doc_url = clean_url(response.geturl(), response.geturl())
        is_pdf = pdf_bytes.startswith(b"%PDF-") or "application/pdf" in doc_type.lower()
        if is_pdf:
            with open(args.rcm_output, "wb") as handle:
                handle.write(pdf_bytes)
        document = {"command_id": rcm_link["id"], "http_status": doc_status,
                    "content_type": doc_type, "content_disposition": disposition,
                    "url": doc_url, "bytes": len(pdf_bytes), "is_pdf": is_pdf,
                    "sha256": hashlib.sha256(pdf_bytes).hexdigest(),
                    "saved_to": args.rcm_output if is_pdf else None}

    report = {
        "source": SEARCH, "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "query": {"dci": args.dci}, "http_status": status,
        "final_url": clean_url(result_url, result_url),
        "jsf_viewstate_submitted": True, "cookies_used": len(jar),
        "result_rows": parser.rows[:100], "links": safe_links[:200],
        "row_count": len(parser.rows), "document_test": document,
        "mode": "single catalogue search; optional single RCM download; no catalogue writes"
    }
    output = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output == "-":
        print(output)
    else:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(output + "\n")
    if status >= 400 or not parser.rows or (document and not document["is_pdf"]):
        return 2
    return 0

if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print(json.dumps({"error": f"{type(exc).__name__}: {exc}"}), file=sys.stderr)
        sys.exit(1)
