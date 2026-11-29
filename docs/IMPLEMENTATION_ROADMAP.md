# NEX — Implementation Roadmap

**Status:** Planned. No application UI implementation is claimed complete.

## Phase 0 — Architecture baseline (completed)

- [x] Confirm NEX and Next.app repository identities.
- [x] Inspect current NEX source tree and four active studio entry points.
- [x] Record structural differences and protected TA boundary.
- [x] Define one Web + Android product architecture.
- [x] Define shared seven-stage and final workspace contracts.

## Phase 1 — Shared design system and editor shell

Deliverables:
- TypeScript design tokens and component variants.
- App shell, navigation, project header and studio registry.
- Seven-step navigation with consistent active/completed/disabled states.
- Shared stage container, headings, helper text, validation and previous/next actions.
- Responsive desktop/tablet/mobile layout.
- Component catalogue/story page for visual review.

Acceptance:
- All studio routes render through the same shell.
- 01–07 occupy the same location and use identical spacing and behavior.
- No duplicated global navigation markup in studio plugins.
- Keyboard and touch navigation work.
- TA reference files remain unchanged.

## Phase 2 — Shared 07 Studio Workspace

Deliverables:
- 9:16 preview host and canvas sizing.
- Scene navigator and contextual inspector.
- Shared timeline and playhead.
- Shared timing engine and duration constraints.
- Play, pause, resume, restart, stop and recording-mode controls.
- Back-to-editor and New Reels confirmation flow.
- Loading, error and WebGL fallback states.

Acceptance:
- Preview, timeline and displayed duration always agree.
- Scene selection updates inspector and preview.
- Pause/resume preserves playhead position.
- Restart resets playback to zero without clearing project data.
- New Reels clears only after explicit confirmation.
- Outro is represented once in the timing model and is not duplicated.

## Phase 3 — Studio plugin migration

Migration order:
1. FM — preserve source types, source-search field and content logic.
2. PA — preserve taxonomy, knowledge context, scope/limitations and no-manual-palette behavior.
3. MI — preserve phrase attribution, author/source and deterministic visual profile.
4. TA — reference-only until the user explicitly authorizes migration/adaptation. Its source stays untouched.

Each migration requires a studio definition, typed schema, seven stage contents, script builder, scene model, validation rules, visual profile/renderer contract and regression fixtures.

## Phase 4 — Web editor stabilization

- Desktop wide, compact desktop and tablet layout.
- Keyboard shortcuts where appropriate.
- Browser refresh recovery for drafts.
- Preview/timeline performance budget.
- Accessibility and reduced-motion review.

## Phase 5 — Android client

- Dedicated React Native Android shell.
- Touch-first navigation, bottom-sheet inspector and scene strip.
- Android back handling and safe-area support.
- Preview scaling and WebGL/render fallback strategy.
- Device performance and recording-mode testing.

## Phase 6 — Shared projects and synchronization

- Authentication and project repository API.
- Cloud save/load and conflict handling.
- Cross-device project sync.
- Versioned project schema and migration strategy.

Do not start cloud sync before local project format and editor state transitions are stable.

## Global UI acceptance checklist

- [ ] Header placement and height are consistent.
- [ ] 01–07 navigation has identical dimensions, spacing, progress behavior and transitions.
- [ ] Stage cards use consistent widths, spacing and typography.
- [ ] Previous/next actions have consistent order and placement.
- [ ] Final studio layout is identical across studios.
- [ ] Preview uses 9:16 and shared responsive sizing rules.
- [ ] Scene strip, timeline and inspector share one interaction model.
- [ ] Buttons use shared variants and accessible labels.
- [ ] Play/pause/resume/restart/stop behave consistently.
- [ ] New Reels confirmation protects unsaved work.
- [ ] Android layout is purpose-designed, not desktop CSS compressed.
- [ ] TA source files remain byte-for-byte unchanged unless separately authorized.
- [ ] Runtime tests are distinguished from static source checks.

## Change control

Implement in small reviewable commits. Do not rewrite all studios in one commit. The original NEX repository is not modified by Phase 0.
