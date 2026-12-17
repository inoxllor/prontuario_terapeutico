#!/usr/bin/env python3
"""Extract RCM section text with page provenance; does not interpret clinical meaning."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path

import fitz

TOP_LEVEL = re.compile(r"^\s*(10|[1-9])\.\s+(.+?)\s*$")
SUBSECTION = re.compile(r"^\s*((?:4\.[1-9])|(?:5\.[1-3])|(?:6\.[1-6]))\s+(.+?)\s*$")

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("pdf", type=Path)
    ap.add_argument("--source-url", default="")
    ap.add_argument("--medicine-id", default="")
    ap.add_argument("--medicine-name", default="")
    ap.add_argument("--output", type=Path, default=Path("infomed-rcm-extracted.json"))
    args = ap.parse_args()

    raw = args.pdf.read_bytes()
    if not raw.startswith(b"%PDF-"):
        raise ValueError("Input is not a PDF")
    doc = fitz.open(stream=raw, filetype="pdf")
    sections: dict[str, dict] = {}
    current = None
    page_texts = []
    for page_no, page in enumerate(doc, start=1):
        text = page.get_text("text", sort=True)
        page_texts.append(text)
        for line in text.splitlines():
            line = " ".join(line.split())
            if not line:
                continue
            match = TOP_LEVEL.match(line) or SUBSECTION.match(line)
            if match:
                key, title = match.group(1), match.group(2).strip()
                current = key
                section = sections.setdefault(key, {"title": title, "pages": [], "text": ""})
                if not section["title"]:
                    section["title"] = title
                if page_no not in section["pages"]:
                    section["pages"].append(page_no)
                section["text"] += line + "\n"
            elif current:
                section = sections[current]
                if page_no not in section["pages"]:
                    section["pages"].append(page_no)
                section["text"] += line + "\n"

    for item in sections.values():
        item["text"] = item["text"].strip()
    expected = [str(n) for n in range(1, 11)]
    missing = [key for key in expected if key not in sections]
    report = {
        "schema_version": "1.0.0",
        "extracted_at_utc": datetime.now(timezone.utc).isoformat(),
        "source": {
            "system": "INFOMED/INFARMED",
            "url": args.source_url or None,
            "medicine_id": args.medicine_id or None,
            "medicine_name": args.medicine_name or None,
            "filename": args.pdf.name,
            "sha256": hashlib.sha256(raw).hexdigest(),
            "bytes": len(raw),
        },
        "pdf": {
            "pages": len(doc),
            "metadata": doc.metadata,
            "text_characters": sum(map(len, page_texts)),
            "encrypted": bool(doc.is_encrypted),
        },
        "extraction": {
            "engine": "PyMuPDF",
            "mode": "text-only; no clinical interpretation",
            "sections_found": sorted(sections, key=lambda x: [int(p) for p in x.split(".")]),
            "missing_top_level_sections": missing,
            "review_required": True,
        },
        "sections": sections,
    }
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"pages": len(doc), "sections": sorted(sections),
                      "missing_top_level_sections": missing,
                      "output": str(args.output)}, ensure_ascii=False))
    return 0 if not missing else 2

if __name__ == "__main__":
    raise SystemExit(main())
