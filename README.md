# NEX — Unified Creative Platform

One NEX product, delivered through two clients:
- **NEX Web:** a full browser-based creative editor.
- **NEX Android:** a dedicated touch-first Android application.

TA, FM, PA and MI are workspaces inside one consistent editor environment. NEX is not a set of unrelated standalone web pages.

## Current phase
**Phase 1 — Shared frontend prototype.** The React + TypeScript + Vite shell builds successfully and is deployed through GitHub Pages. Runtime and device validation remain outstanding. [Open NEX Web preview](https://parviz1999-yg.github.io/Next.app/).

## Project control
**[Open the authoritative project journal](PROJECT_JOURNAL.md).**

All requirements, completed work, blockers, acceptance criteria and next tasks are tracked in that single journal. Update it after every implementation or verification task.

## Product rules
1. One editor shell and one design system across all studios.
2. Setup stages 01–07, final workspace, buttons, preview, timeline and navigation share one interaction standard.
3. Studio-specific content, scene logic and visual generation remain separate plugins.
4. TA is the protected reference. Inspect and document it; do not change it without explicit permission.
5. Web and Android share project schema, studio definitions, design tokens, validation and timing rules.
6. Android is a first-class mobile editor, not a compressed desktop page or a WebView wrapper.
7. Preview is an interactive editing surface, not a decorative video frame.

## Documentation
- [Authoritative project journal](PROJECT_JOURNAL.md)
- [Product architecture](docs/PRODUCT_ARCHITECTURE.md)
- [Existing studio UI audit](docs/STUDIO_UI_AUDIT.md)
- [Implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md)

## Repository boundary
- Parviz1999-yg/NEX remains the legacy/reference source during migration.
- Parviz1999-yg/Next.app is the new unified Web + Android product.
- Do not copy standalone HTML pages wholesale into the new app.
- Do not edit TA during extraction of its behavior and visual standard.

## Planned technology direction
TypeScript-first shared domain contracts, React-based Web client, React Native-based Android client, shared editor core and studio contracts. Backend and cloud persistence follow only after the local editor workflow is validated.

This stack is a direction, not an implemented application.
