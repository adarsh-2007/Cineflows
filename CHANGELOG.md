# CineFlow 1.0.2 — Workflow & CRUD Stability

## Fixed
- PRODUCE and FINISH navigation headings are now real expandable/collapsible controls.
- Role switching now changes the visible workspace instead of only changing the label.
- Existing/default records can be edited or deleted across project-data modules.
- Storyboard frames can attach, replace and remove local image files.
- Scene deletion now safely removes linked storyboard frames, shots and schedule references.
- Location and shoot-day deletion clean up linked schedule references.
- Asset deletion removes locally stored blobs and linked review comments.
- Existing IndexedDB projects migrate forward to the 1.0.2 state shape.

## Role-focused workspaces
- Director
- Producer
- 1st AD
- DOP
- Editor
- Production
- Optional **All Modules** view

## CRUD coverage
Direct edit/delete or inline editing is now available for scenes, revisions, documents, AV rows, breakdown elements, casting, locations, lookbook boards, storyboard frames, shots, shoot days, crew, tasks, budget lines, assets, review comments, post milestones, rights records and deliverables.
