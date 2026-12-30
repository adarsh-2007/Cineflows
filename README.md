# CineFlow — Sandalwood Edition

A local-first production workspace for independent filmmakers. This release uses fictional demonstration records and original abstract CSS artwork. No real production data is included in the release snapshot.

## Run locally

Requires Python 3 and a recent browser. Run `python serve.py` from the repository root, or use `start.bat` (Windows) or `sh start.sh` (macOS/Linux). Open the local address printed by the server. Use the studio link to enter the workspace.

## Features

Screenplay writing, storyboards, shot lists, casting, crew, budgets, schedules, call sheets, review notes, post-production, rights and delivery. Structured project data is stored locally via IndexedDB; JSON backup/import and optional local-folder media access are available. Optional AI requires a separately configured endpoint. It sends selected project context to that endpoint; use only a trusted local service if confidentiality matters.

## Limitations

No hosted authentication, secure remote collaboration or multi-user synchronization. Do not expose the local server to untrusted networks. Use verified contact and safety information for actual productions; demo records are not real emergency guidance. Data persists in the browser; export a backup before clearing storage.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](SECURITY.md).

## License

Original source code and documentation are licensed under MIT; see [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Third-party names, trademarks and linked material are not relicensed by this project. This is an independent project, not affiliated with named film personalities or companies.


## 1.0.2 workflow update

- PRODUCE and FINISH are now expandable navigation sections instead of passive labels.
- Role switcher now creates focused department workspaces. See `ROLE_MATRIX.md`.
- Storyboard frames support local image upload, replacement and removal.
- Default/sample records are editable/deletable throughout the main project-data modules.
- Use **Show all modules** from the role picker whenever you want the complete studio workspace.
# CineFlow 1.0.2 — Sandalwood Edition
## Workflow and stability notes

This early-stage release focuses on responsive layouts, screenplay PDF download, writing shortcuts and visual planning. See [QA.md](QA.md) for tested and pending items.

## Run on Windows
1. Clone or download the repository to a permanent folder.
2. Close any older CineFlow server command window first.
3. Double-click `start.bat`.
4. CineFlow opens at `http://localhost:4173` only after the local server binds successfully.
5. Chrome or Edge is recommended for optional local-folder media access.

The new launcher deliberately does **not** open the browser before the server starts, which avoids accidentally showing an older CineFlow build still running on port 4173.

## Screenplay — direct writing + PDF
Open **Create → Screenplay** and type directly into the screenplay page. There is no Edit mode.

New in 1.0.2:
- **PDF** button downloads a real `.pdf` screenplay file locally.
- **Fountain** export remains available.
- **Shortcuts** opens an in-app keyboard reference.
- `Ctrl/Cmd + Enter` — new scene.
- `Ctrl/Cmd + 1` — focus scene heading.
- `Ctrl/Cmd + 2` — insert Action.
- `Ctrl/Cmd + 3` — insert Character.
- `Ctrl/Cmd + 4` — insert Parenthetical.
- `Ctrl/Cmd + 5` — insert Dialogue.
- `Ctrl/Cmd + 6` — insert Transition.
- `Tab` while writing — cycle the current block type.
- `Enter` — smart next screenplay block.
- `Shift + Enter` — line break inside the current block.
- `Ctrl/Cmd + Shift + P` — download screenplay PDF.
- `Ctrl/Cmd + S` — save immediately; normal autosave continues in the background.

The PDF is generated entirely in the browser from rendered screenplay pages, so Kannada/English mixed text can use the fonts available on the local system rather than depending on a cloud service.

## Visual Plan fixes
Lookbook, Storyboard and Shot List are no longer demo-only surfaces.

### Lookbook
- Add board opens a real form.
- Edit board.
- Delete board.
- Category, status, creative note and visual treatment fields.

### Storyboard
- Add frame through a scene-linked form.
- Edit / delete frame.
- Scene, frame number, composition, audio note and status.
- **Create shot** promotes a storyboard frame into the technical Shot List.

### Shot List
- Full Add Shot form.
- Edit Shot form.
- Delete Shot.
- Inline editing for shot number, size, lens, movement, camera, FPS, duration, setup, status and notes.
- Responsive horizontal table on narrower screens.

## Other add-flow fixes
The following formerly partial actions are now functional:
- Docs: create/delete documents; document title, type and body autosave.
- AV Script: add/delete AV rows; Video/Audio/Time autosave.
- Shooting Schedule: Add Shoot Day now asks for date, call time and notes.
- Post Pipeline: Add Milestone uses a real form; milestone fields are editable inline.
- Rights & Delivery: add a rights record or deliverable through real forms; deliverable rows are editable.

## Responsive pass
The main application shell, Visual Plan grids, screenplay editor, modals, tables, schedule board, review layout and page action bars received a dedicated tablet/mobile pass.

Notable behaviour:
- Scene navigator becomes a horizontal swipe rail on small screens instead of disappearing.
- Screenplay toolbar can scroll horizontally.
- Schedule changes from a sideways desktop board into stacked shoot-day cards on small screens.
- Wide technical tables remain horizontally scrollable rather than clipping the page.
- Visual cards collapse to a single-column layout on phones.
- Modals become bottom-sheet-like on narrow screens.

## Storage and stale-cache fix
Structured data remains local in IndexedDB. JSON backup/import remains supported.

The service-worker cache uses a release-specific version and uses network-first behaviour for the local app shell, with cache fallback when offline. Older CineFlow caches are deleted during activation. This reduces the chance of a browser silently serving stale JavaScript/CSS after an update.

## Important limitation
CineFlow is still a local-first website, not a hosted SaaS. Secure internet guest links, server-side collaboration, email/SMS analytics and true multi-user synchronization require a backend. They are intentionally not simulated in this website-only branch.
