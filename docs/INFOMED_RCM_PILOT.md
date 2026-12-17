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
