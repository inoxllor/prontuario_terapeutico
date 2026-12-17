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

