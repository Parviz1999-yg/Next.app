# NEX — Existing Studio UI Audit

**Audit date:** 2026-11-29  
**Source:** default branch of Parviz1999-yg/NEX  
**Scope:** source-level inspection of TA, FM, PA and MI entry HTML and shared theme.  
**Not performed:** interactive browser testing, screenshot comparison, Android device testing or WebGL performance testing.

## 1. Executive finding

The current studios do not yet have one identical frontend. They share a broad Reels workflow and a common theme stylesheet, but their DOM structures, step navigation, stage counts, labels and control composition differ.

The shared assets/css/studio-theme.css is a visual override layer. It does not create a common component architecture or guarantee matching behavior. NEX needs a shared editor shell and component contracts, not just more CSS overrides.

## 2. Source inventory

| Studio | Entry point | Current structure |
|---|---|---|
| TA | tavsiya-akkaunt/index.html | Page-based flow with named page-* screens and a direction-selection entry screen |
| FM | foydali-manba/index.html | Wizard with seven progress markers and separate step content |
| PA | postulat-aksioma/index.html | Wizard with six progress markers |
| MI | maxsus-iboralar/index.html | Seven numbered step buttons and separate step-panel content |

## 3. Confirmed structural mismatches

### TA
- Uses page-based navigation (including page-home and named page-* sections), rather than the same seven numbered step navigation used by MI.
- The inspected entry screen contains multiple content directions, including a legacy QF/fact direction. The active studio catalogue is TA/FM/PA/MI, so retired QF must not be reintroduced as an active studio.
- Its studio workspace includes scene editing, duration controls, a scene list, preview and recording controls.
- TA is the protected reference: inspect behavior and visual rhythm; do not change its source without explicit permission.

### FM
- Uses seven progress markers (01–07).
- Has dedicated source, script, narrative, visual direction, palette, animation and studio stages.
- Preserve source-type semantics and the source-search guidance when migrating.

### PA
- Current entry HTML uses six progress markers, not seven.
- It does not have a dedicated palette stage in its current flow. The new shared shell must still expose slot 05, with PA's approved automatic visual profile or concise visual summary as its content.
- Preserve its concept taxonomy, knowledge-domain context, scope/limitations and five-scene narrative model.

### MI
- Uses seven numbered step buttons.
- The inspected entry HTML contains six scene script fields. Scene count and setup-stage count are separate concepts.
- Includes phrase attribution state, author/source, meaning/context and smart visual profile explanation.
- Preserve automatic visual-profile logic and attribution caution.

## 4. Cross-studio differences to normalize

- Stage navigation: TA page navigation vs FM/PA progress markers vs MI clickable step buttons.
- Stage count: FM/MI = 7; PA = 6; TA does not expose the same 01–07 navigation.
- Final studio control layouts are independently authored.
- Button labels, grouping, sizing and placement have no single component contract.
- Preview and playback controls need one shared host.
- Timeline/scene list and scene-duration implementations are separate.
- Session persistence and reset behavior need one shared editor state model.
- Responsive CSS exists, but a consistent responsive editor layout is not guaranteed by the current DOM.

## 5. Existing shared theme: value and limits

The legacy repository includes assets/css/studio-theme.css with shared navy/blue tokens and overrides for top bars, panels, buttons, form controls, preview frames and mobile layouts.

It is useful as a visual reference, but:
- selector coverage depends on each studio's markup;
- identical CSS does not imply identical control order or behavior;
- stage navigation remains structurally different;
- per-studio CSS can override shared rules;
- there is no shared typed state/component contract.

Conclusion: retain the stylesheet as a reference for colors and visual language, not as the architecture to copy forward.

## 6. Protected and migratable boundaries

- **TA:** protected reference. No source edits during standardization without explicit permission.
- **FM, PA, MI:** may be migrated into the shared shell after their domain behavior is documented and regression criteria exist.
- **QF:** archived legacy module only; exclude from active studio registry.

## 7. Migration principles

1. Extract TA layout and interaction rules by source inspection and observation, not by modifying TA.
2. Implement a new shared EditorShell in Next.app.
3. Move FM, PA and MI into studio definitions that supply data and stage content.
4. Keep all seven step positions visible. If manual palette is unnecessary, stage 05 displays an automatic profile or visual summary.
5. Keep the 07 workspace identical in layout; only studio content, scene labels and renderer vary.
6. Use one playback clock and one duration model for preview, timeline and recording mode.
7. Use one action hierarchy and button system.
8. Test desktop, tablet, Android touch and narrow-screen behavior before declaring parity.

## 8. Audit confidence

Structural findings are based on current source files. Visual parity, usability, timing correctness and touch interactions remain unverified until runtime testing is completed.
