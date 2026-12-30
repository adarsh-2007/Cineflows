# Release verification

Checks run against the public release snapshot on 30 December 2026:

- JavaScript, Python and shell launcher syntax.
- All 24 route templates render from the fictional project in a JavaScript runtime.
- Six role filters and All Modules mode.
- Fictional contact fixtures and scene/location/shot relationships.
- Scene creation and deletion with linked-record cleanup; storyboard-to-shot promotion; state merge.
- PDF generation using a local canvas runtime; PDF parser confirms a valid one-page PDF.
- Local HTTP serving and service-worker cache asset checks.
- Credential patterns, personal demo contacts and distributed media reviewed; no bundled third-party artwork or package dependencies.

These are targeted smoke and model-level tests, not a complete browser acceptance suite. Chromium could not start in the test environment (browser binary missing).

## Manual acceptance checklist

1. Launch with Python 3 and open the studio in a current browser.
2. Test role and section switching; create, edit and delete records in each module.
3. Upload, replace and remove a fictional storyboard image; refresh and verify persistence.
4. Write screenplay text and export Fountain/PDF; export and re-import a fictional JSON project.
5. Test desktop and mobile layouts, IndexedDB persistence and offline reload.
6. Use a trusted local AI endpoint only if you choose to test optional AI.
