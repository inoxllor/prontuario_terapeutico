# INFOMED RCM pilot

This pilot starts with a **read-only connectivity/form-discovery test** against the official INFOMED web application.

## Authorization

The project maintainer confirms that written INFARMED authorization is held for the intended automated access and use. Keep the authorization correspondence in the project's private records; do not commit personal contacts or confidential correspondence.

## Run locally

```bash
python scripts/infomed_probe.py --delay 1.5 --output infomed-probe.json
```

The probe:
- checks the public home page, advanced-search page and usage guide;
- follows redirects and records HTTP status/content type;
- discovers HTML forms and named controls (including JSF state fields);
- lists links whose metadata suggests RCM/document resources;
- strips query strings from reported URLs to avoid leaking session IDs;
- does not submit forms, download RCMs, or change any SITE PRONTUÁRIO data.

## Pilot acceptance criteria

1. All three pages return HTTP 200.
2. The advanced-search page exposes a usable search form and named fields.
3. A subsequent, separately reviewed adapter can submit one test query and identify the correct medicine/presentation.
4. The RCM link resolves to a Portuguese document and its revision metadata can be recorded.
5. The PDF extractor captures section headings 1–10 and retains page/section provenance.
6. No clinical field is written to the production catalogue during the pilot.

## Next step

Use the probe output to implement the exact form submission protocol (including JSF view state if present). Do not guess internal endpoints or reuse expired session IDs. Only after one medicine/presentation passes end-to-end validation should the pilot expand to five test medicines.

## Live page discovery (17 December 2026)

The official advanced-search page is reachable at:

- https://extranet.infarmed.pt/INFOMED-fo/pesquisa-avancada.xhtml

The rendered page exposes search criteria for active substance/DCI, pharmaceutical form, strength, medicine name, marketing authorisation holder, process number, route, product group, registration number, CNPEM and CHNM. The results table exposes MED ID, medicine name, active substance/DCI, pharmaceutical form, strength, holder, marketing status, AIM status and a documents column. This confirms that the catalogue can be reconciled at medicine/presentation level rather than by DCI alone.

The page is an XHTML application. Its actual form field names, view-state lifecycle and document URLs still need to be confirmed from a live HTTP/browser session. The rendered page is not sufficient evidence to hard-code request parameters. The probe must therefore remain read-only until its GitHub Actions report is inspected.

## Extraction contract (next implementation stage)

Each downloaded document should be recorded with: INFOMED MED ID, process/AIM identifier where available, medicine name, presentation, source URL, retrieval timestamp (UTC), document filename, SHA-256, PDF metadata, detected language, extraction method and parser version. Extracted sections must retain page numbers and exact source text. Structured clinical fields are draft candidates only; they must never overwrite production content without validation.

## First live catalogue search

The GitHub Actions probe completed successfully: all three INFOMED pages returned HTTP 200. The advanced-search page returned a valid JSF form with a fresh `javax.faces.ViewState`, and a single POST search for `paracetamol` returned catalogue rows with MED IDs and the expected document commands. This validates the session-cookie + JSF form submission mechanism.

The first result was MED ID 147 (Afebryl; combination containing paracetamol), with an RCM command present. The pilot now tests the RCM command for one result only; it does not crawl or bulk-download documents. A transient syntax error in the first version of the optional download step was corrected before the next validation run.


## End-to-end pilot result

Validated in GitHub Actions on 17 December 2026:

- INFOMED home, advanced-search and guide pages: HTTP 200.
- Advanced-search JSF form: session cookie and fresh ViewState successfully reused for one search.
- Query `paracetamol`: HTTP 200; catalogue rows returned with MED IDs and RCM command controls.
- Selected one RCM only: MED ID 147, Afebryl 300 mg + 200 mg + 300 mg, comprimido efervescente.
- RCM download: HTTP 200, `application/pdf`, 182,142 bytes, 13 pages; PDF signature verified.
- SHA-256: `6596873167cc1069cceb2c5e303e1f23fac6c2a7d4dad1320ead835cb3f0bafd`.
- PDF metadata indicates creation/revision on 15 July 2026; this is document metadata, not necessarily the effective regulatory date.

The extractor `scripts/infomed_rcm_extract.py` now emits sections 1–10 and subsections 4.1–4.9, 5.1–5.3 and 6.1–6.6 with page numbers, raw extracted text, PDF metadata and SHA-256. It does not interpret clinical meaning or update the medicine catalogue. The workflow now includes this extraction step; its first run is pending.


## Extraction validation result

The full GitHub Actions workflow completed successfully on 17 December 2026. PyMuPDF extracted all top-level sections 1–10 and all expected subsections 4.1–4.9, 5.1–5.3 and 6.1–6.6 from the 13-page Afebryl RCM. No top-level section was missing. Section 4.2 was retained with the original Portuguese text and page provenance. The generated JSON records the source medicine ID, filename, PDF metadata, SHA-256, page count, extracted sections and a mandatory review flag.

Acceptance status for this one-document pilot: catalogue search **passed**, one RCM download **passed**, PDF integrity check **passed**, structured section extraction **passed**. No production medicine data was modified. The PDF and extraction JSON remain in the temporary GitHub Actions artifact and are not committed to the repository.

## Next phase

Expand the controlled pilot to five medicines with different pharmaceutical forms, then build the incremental catalogue synchronizer. The full synchronizer must deduplicate by MED ID/AIM/presentation, track changed RCMs by SHA-256, and create reviewable JSON proposals; it must not write clinical content directly into production fiches.


## Five-medicine expansion

The pilot workflow is being expanded to five DCI queries: paracetamol, ibuprofeno, amoxicilina, omeprazol and metformina. For each query it will download only the first matching RCM, validate the PDF, extract sections and store the result in a short-lived Actions artifact. This tests the same pipeline against different products before catalog-wide scheduling.



## Sincronização semanal (17 December 2026, D31)

The pilot is superseded by `scripts/infomed/` (the pilot workflow no longer runs on a schedule):

- `catalogo.py` — one advanced search per pharmacotherapeutic subgroup (~380), using the page's own Excel export (`lista_infomed.xlsx`) instead of paging the table: substance/DCI, name, form, strength, holder, generic flag, AIM and marketing status. Default filters: authorised and marketed. Requests spaced ≥2.5 s; a fresh session every 12 searches (the JSF session slows down otherwise); resumable progress file.
- `sincronizar.mjs` — matches fiches to catalogue rows by **same substance set and salt** (salt-free only as a fallback), a **route** compatible with the fiche (`vias`, or the subgroup for local-use groups) and the **same subgroup** when available. This fixes the pilot's first-result choice (paracetamol → Afebryl, a combination). Writes `marcas`/`apres` only on non-validated fiches still marked «confirmar», tagged «[Infomed, date; não validado]»; validated fiches are reported, never changed.
- `rcm.py` — for draft fiches (and PT DCIs without a fiche), searches the chosen product by name and DCI, confirms form and strength on the results row, downloads that row's RCM and extracts sections 4.1–4.9 (`pdftotext -layout`) into `docs/revisoes/infomed/secoes-infomed.json.gz`. The Gemini job summarises them (no translation). No clinical text is written by these scripts.
