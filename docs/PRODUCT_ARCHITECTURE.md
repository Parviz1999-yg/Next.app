# NEX — Product Architecture

**Status:** Architecture baseline, not implementation  
**Date:** 2026-11-29  
**Product:** One NEX product, two clients — Web and Android

## 1. Product definition

NEX is a compact professional creative editor inspired by Canva's clarity and workflow discipline. It is not a landing page with four links to separate pages.

The user enters one editor environment, chooses a studio, configures a Reels project through seven predictable stages, edits scenes in a shared studio workspace, and reviews the result in one consistent preview and timeline.

### Clients

- **NEX Web:** full editor for desktop and tablet browsers. Horizontal space supports a compact settings rail, central 9:16 canvas, contextual inspector and timeline.
- **NEX Android:** dedicated mobile application. The same editing model is reorganized for touch: compact top bar, 9:16 preview, swipeable scene strip, contextual bottom sheet and thumb-reachable actions.

Both clients share the project schema, studio definitions, design tokens, validation rules, timing engine and rendering contracts. Layout adapts to screen size; product behavior and visual language remain consistent.

## 2. Non-negotiable shared UX

Every studio (TA, FM, PA, MI) shares:
1. Header and studio identity.
2. Seven-step setup navigation, numbered 01–07.
3. Step title, progress state and consistent previous/next actions.
4. Final studio workspace.
5. 9:16 preview frame and preview state indicators.
6. Scene selector and timeline.
7. Scene text/content inspector.
8. Scene duration controls and total duration display.
9. Play, pause, resume, restart and stop behavior.
10. Recording-mode entry and visible exit/pause controls.
11. Back-to-studio and return-to-dashboard navigation.
12. New Reels action with confirmation before destructive reset.
13. Consistent loading, disabled, error, empty and success states.
14. Keyboard, touch and accessibility behavior.

A studio may add domain-specific fields, but cannot move, rename or redesign shared controls without an explicit product decision.

## 3. Seven-stage workflow contract

The shared shell owns stage navigation and progression. Each studio supplies stage content, not a separate navigation implementation.

| Stage | Shared role | Studio-specific content |
|---|---|---|
| 01 | Source / subject | Account, resource, principle or phrase data |
| 02 | Script | Scene sequence and editable copy |
| 03 | Narrative | Tone, audience and delivery |
| 04 | Visual direction | Studio-specific visual language |
| 05 | Palette / visual profile | Palette or approved automatic visual profile |
| 06 | Motion | Animation intensity, speed and behavior |
| 07 | Studio | Preview, scenes, timing, playback and recording |

If a studio does not need a manual palette picker, stage 05 still exists and shows an automatic visual profile or concise confirmation. Do not remove the stage and make navigation inconsistent.

Stage labels may be adapted to the studio's semantics; numbering, placement, progress behavior, spacing and navigation remain identical.

## 4. Editor shell layout

### Desktop / wide web
- **Top bar:** NEX brand, current studio, project title/save status, undo/redo when supported, compact menu.
- **Left rail:** seven setup stages; editor tools and scene navigation in studio mode.
- **Center stage:** dominant 9:16 preview canvas. Canvas controls stay close without obscuring content.
- **Right inspector:** contextual settings for the selected stage or scene. Advanced controls use progressive disclosure.
- **Bottom timeline:** ordered scenes, duration markers, playhead and playback controls. Timeline may collapse on short viewports.

### Android / narrow screens
- **Top bar:** back, studio/project name, save state and overflow menu.
- **Main area:** responsive 9:16 preview.
- **Scene strip:** horizontally scrollable thumbnails/chips below preview.
- **Inspector:** contextual bottom sheet or compact panel for selected scene/setting.
- **Primary actions:** one obvious primary action per context; secondary actions grouped predictably.
- **Recording mode:** preview-first, with pause and return controls visible and reachable.

Never compress the desktop inspector into unreadable phone columns. Convert it to a sheet or sequential panel.

## 5. Component hierarchy

~~~text
NEXApplication
├── AppRouter
├── ProjectLibrary
└── EditorShell
    ├── EditorTopBar
    ├── SetupWizard
    │   ├── StepNavigation (01–07)
    │   ├── StepHeader
    │   ├── StepContentSlot
    │   └── StepNavigationActions
    └── StudioWorkspace
        ├── PreviewStage (9:16)
        ├── PreviewControls
        ├── SceneNavigator
        ├── ContextInspector
        ├── Timeline
        └── PlaybackAndRecordingControls

Studio plugins:
├── TAStudioDefinition
├── FMStudioDefinition
├── PAStudioDefinition
└── MIStudioDefinition
~~~

Shared components own layout, spacing, navigation, button variants, accessibility and touch/keyboard behavior. Studio plugins own field definitions, script generation, scene semantics, visual profile selection and rendering content.

## 6. Studio plugin contract

Each studio implements a typed definition:
- id, name, description and version
- steps[7]: stage title, help text, validation and content component
- createInitialProject()
- validateStep(stepId, project)
- buildScript(project)
- createSceneModel(project)
- resolveVisualProfile(project)
- renderScene(scene, renderContext)
- getDurationConstraints(scene)
- getOutroProfile()

This is a conceptual contract until TypeScript types and tests exist. Studio plugins must not own global navigation or shared button placement.

## 7. Shared project and editor state

Separate portable project data from transient editor state.

### Project data
- projectId, studioId, schemaVersion and title
- sourceData
- narrativeSettings
- visualSettings
- scenes[] (stable scene ID, order, content, duration and scene-specific settings)
- outroSettings
- createdAt and updatedAt

### Transient editor state
- current setup stage
- selected scene ID
- playback status and playhead
- active inspector panel
- preview quality/render status
- unsaved-change indicator
- recording mode state

Transient state must not leak into the portable project format unless deliberately included in a recoverable editing session.

### Session and persistence
- First editor milestone may use local draft persistence to protect against refresh.
- New Reels requires confirmation before clearing the current draft.
- Storage is abstracted behind a repository interface so local storage can later be replaced or supplemented by authenticated cloud storage.
- Web and Android use one project schema.
- Large media assets are not stored as base64 in ordinary project JSON.

## 8. Rendering and preview

The preview is a first-class rendering surface.
- Base composition: 1080×1920 logical design space, displayed responsively at 9:16.
- Text, 2D graphics, 3D/WebGL layers and outro are composed through a shared render contract.
- Studio renderers provide content; shared preview host owns sizing, playback clock, active scene and loading/error states.
- A 2D fallback preserves readable content if WebGL is unavailable.
- Preview, timeline, playback and recording indicator read from one timing engine. No independent timers per control.
- NEX outro is an explicit final segment represented in project data and timing rules, not hardcoded inconsistently.
- Do not promise MP4 export until a real, tested export pipeline exists. Existing workflow uses device screen recording and external audio/video finishing.

## 9. Design system

The design system defines tokens and component variants, not a CSS skin pasted over unrelated DOM structures.

### Visual direction
Professional, compact, legible and calm. Deep navy/graphite foundation, bright electric-blue accents and restrained metallic highlights. Avoid oversized headings, excessive decorative panels, repeated gradients and large empty gaps. Motion clarifies state rather than slowing editing.

### Token groups
- color: background, surface, elevated surface, border, text, muted text, accent, focus, danger and success.
- spacing: 4 / 8 / 12 / 16 / 20 / 24 / 32.
- radius: compact / panel / pill.
- typography: display / heading / body / label / caption.
- dimensions: topbar height, control height, inspector width, preview max width and touch target.
- motion: fast / standard / expressive; reduced-motion mode.

### Control standards
- Primary button: one per action group, clear verb label.
- Secondary button: navigation or alternate action.
- Tertiary/icon button: utility with accessible label and tooltip where relevant.
- Destructive action: separated and confirmed.
- Disabled state: visually distinct; show reason when not obvious.
- Android primary controls target at least 44–48 dp.
- Controls define focus, pressed, hover (web), disabled, loading and error states.

## 10. Responsive breakpoints

- Wide desktop: 1200 px and above — full editor shell.
- Compact desktop/tablet: 768–1199 px — collapsible rails and compact inspector.
- Mobile: below 768 px — preview, scene strip and contextual sheet.
- Narrow mobile: below 390 px — condensed labels, horizontally scrollable step navigation and no clipped primary actions.

CSS breakpoint checks do not replace Android device testing.

## 11. Repository boundaries

- NEX remains the legacy/reference source while the new product is developed.
- Next.app owns the new product architecture and implementation.
- TA is inspected as the reference and is not edited during this phase.
- FM, PA and MI migrate into studio plugin definitions; their current pages are behavior references, not templates to copy.
- Do not import legacy standalone HTML pages wholesale.
- Studio plugins do not depend on one another or mutate one another's project/session state.
- QF is archived legacy and must not appear in the active studio registry.

## 12. First milestone non-goals

Full billing, AI generation, MP4 export, social publishing, real-time collaboration and asset marketplace are outside the first UI standardization milestone.

## 13. Decisions to validate during implementation

1. Confirm framework and package versions.
2. Validate a shared rendering strategy for Web and Android, including WebGL compatibility and performance.
3. Confirm local draft storage and cloud sync strategy.
4. Decide which UI primitives can be shared directly and which need platform-specific rendering while retaining shared design/state contracts.
5. Set accessibility and performance budgets on representative Android devices.
