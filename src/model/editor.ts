/**
 * NEX editor project schema.
 * Renderer-independent model shared by the editor UI and future clients.
 */

export const EDITOR_SCHEMA_VERSION = 1 as const;
export const EDITOR_STORAGE_KEY = "nex-editor-project-v1";

export type StudioId = "TA" | "FM" | "PA" | "MI";
export type TrackKind = "background" | "video" | "image" | "text" | "shape" | "effect" | "audio";
export type ElementKind = "text" | "shape" | "image" | "video" | "background-2d" | "background-3d" | "logo";
export type EasingName = "linear" | "ease-in" | "ease-out" | "ease-in-out" | "step";
export type Interpolation = "linear" | "hold" | "bezier";

export interface Point {
  x: number;
  y: number;
}

export interface Transform {
  /** Normalized coordinates in the 9:16 composition (0..1). */
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  anchor: Point;
  opacity: number;
  visible: boolean;
  locked: boolean;
}

export interface GradientStop {
  color: string;
  position: number;
}

export interface ElementStyle {
  fill: string;
  gradient?: {
    angle: number;
    stops: GradientStop[];
  };
  stroke: string;
  strokeWidth: number;
  shadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  textAlign?: "left" | "center" | "right";
  lineHeight?: number;
  letterSpacing?: number;
  borderRadius?: number;
  material?: "flat" | "glass" | "chrome" | "liquid-metal";
}

export interface Keyframe<T = unknown> {
  id: string;
  /** Time relative to the owning clip, in milliseconds. */
  timeMs: number;
  value: T;
  interpolation: Interpolation;
  easing?: EasingName;
  /** Optional bezier control points, normalized 0..1. */
  bezier?: [number, number, number, number];
}

export interface AnimatedProperty {
  path: string;
  keyframes: Keyframe[];
}

export type EffectType =
  | "fade"
  | "slide"
  | "scale"
  | "rotate"
  | "blur"
  | "glow"
  | "shadow"
  | "liquid"
  | "parallax"
  | "custom";

export interface ElementEffect {
  id: string;
  type: EffectType;
  enabled: boolean;
  phase: "in" | "out" | "loop" | "whole";
  startMs: number;
  durationMs: number;
  easing: EasingName;
  intensity: number;
  parameters: Record<string, string | number | boolean>;
}

interface BaseElement {
  id: string;
  kind: ElementKind;
  name: string;
  transform: Transform;
  style: ElementStyle;
  effects: ElementEffect[];
  animatedProperties: AnimatedProperty[];
  metadata: Record<string, string | number | boolean | null>;
}

export interface TextElement extends BaseElement {
  kind: "text";
  content: string;
}

export interface ShapeElement extends BaseElement {
  kind: "shape";
  shape: "rectangle" | "ellipse" | "line";
}

export interface ImageElement extends BaseElement {
  kind: "image";
  source: string;
  fit: "cover" | "contain" | "fill";
}

export interface VideoElement extends BaseElement {
  kind: "video";
  source: string;
  muted: boolean;
}

export interface Background2DElement extends BaseElement {
  kind: "background-2d";
  backgroundType: "solid" | "gradient" | "image" | "pattern";
  motion: string;
}

export interface Background3DElement extends BaseElement {
  kind: "background-3d";
  preset: string;
  camera: {
    zoom: number;
    depth: number;
    rotationX: number;
    rotationY: number;
  };
  fallbackColor: string;
}

export interface LogoElement extends BaseElement {
  kind: "logo";
  brand: string;
}

export type EditorElement =
  | TextElement
  | ShapeElement
  | ImageElement
  | VideoElement
  | Background2DElement
  | Background3DElement
  | LogoElement;

export interface Clip {
  id: string;
  elementId: string;
  startMs: number;
  endMs: number;
  sourceStartMs: number;
  sourceEndMs: number;
  enabled: boolean;
  zIndex: number;
}

export interface Track {
  id: string;
  name: string;
  kind: TrackKind;
  enabled: boolean;
  muted: boolean;
  locked: boolean;
  clips: Clip[];
  elements: EditorElement[];
}

export interface Scene {
  id: string;
  name: string;
  durationMs: number;
  order: number;
  tracks: Track[];
  backgroundColor: string;
}

export interface EditorProject {
  id: string;
  schemaVersion: typeof EDITOR_SCHEMA_VERSION;
  name: string;
  studioId: StudioId;
  createdAt: string;
  updatedAt: string;
  width: number;
  height: number;
  fps: number;
  durationMs: number;
  scenes: Scene[];
  settings: {
    animationProfile: string;
    backgroundMode: "2d" | "3d" | "hybrid";
    autoSave: boolean;
  };
}

export interface LegacyScene {
  id: number;
  title: string;
  subtitle: string;
  duration: number;
}

export interface LegacyProjectInput {
  name?: string;
  studioId?: StudioId;
  scenes: LegacyScene[];
  animationProfile?: string;
}

const defaultTransform = (overrides: Partial<Transform> = {}): Transform => ({
  x: 0.08,
  y: 0.08,
  width: 0.84,
  height: 0.84,
  rotation: 0,
  scaleX: 1,
  scaleY: 1,
  anchor: { x: 0.5, y: 0.5 },
  opacity: 1,
  visible: true,
  locked: false,
  ...overrides
});

const defaultStyle = (overrides: Partial<ElementStyle> = {}): ElementStyle => ({
  fill: "#F4F7FC",
  stroke: "transparent",
  strokeWidth: 0,
  material: "flat",
  ...overrides
});

function createTextElement(id: string, name: string, content: string, y: number, fontSize: number): TextElement {
  return {
    id,
    kind: "text",
    name,
    content,
    transform: defaultTransform({ x: 0.1, y, width: 0.8, height: 0.2 }),
    style: defaultStyle({ fontSize, fontWeight: 600, textAlign: "left", lineHeight: 1.2 }),
    effects: [],
    animatedProperties: [],
    metadata: {}
  };
}

function createLegacyScene(scene: LegacyScene, order: number): Scene {
  const durationMs = Math.max(1000, Math.round(scene.duration * 1000));
  const titleId = `legacy-${scene.id}-title`;
  const subtitleId = `legacy-${scene.id}-subtitle`;
  const titleElement = createTextElement(titleId, "Sarlavha", scene.title, 0.24, 34);
  const subtitleElement = createTextElement(subtitleId, "Izoh", scene.subtitle, 0.56, 18);
  const backgroundId = `legacy-${scene.id}-background`;
  const background: Background2DElement = {
    id: backgroundId,
    kind: "background-2d",
    name: "NEX gradient fon",
    backgroundType: "gradient",
    motion: "ambient",
    transform: defaultTransform({ x: 0, y: 0, width: 1, height: 1 }),
    style: defaultStyle({
      fill: "#101722",
      gradient: {
        angle: 135,
        stops: [
          { color: "#101722", position: 0 },
          { color: "#17345B", position: 0.58 },
          { color: "#1769E8", position: 1 }
        ]
      }
    }),
    effects: [],
    animatedProperties: [],
    metadata: {}
  };

  const backgroundTrack: Track = {
    id: `scene-${scene.id}-track-background`,
    name: "Fon",
    kind: "background",
    enabled: true,
    muted: false,
    locked: false,
    elements: [background],
    clips: [{ id: `clip-${backgroundId}`, elementId: backgroundId, startMs: 0, endMs: durationMs, sourceStartMs: 0, sourceEndMs: durationMs, enabled: true, zIndex: 0 }]
  };
  const textTrack: Track = {
    id: `scene-${scene.id}-track-text`,
    name: "Matn",
    kind: "text",
    enabled: true,
    muted: false,
    locked: false,
    elements: [titleElement, subtitleElement],
    clips: [
      { id: `clip-${titleId}`, elementId: titleId, startMs: 0, endMs: durationMs, sourceStartMs: 0, sourceEndMs: durationMs, enabled: true, zIndex: 10 },
      { id: `clip-${subtitleId}`, elementId: subtitleId, startMs: 0, endMs: durationMs, sourceStartMs: 0, sourceEndMs: durationMs, enabled: true, zIndex: 11 }
    ]
  };

  return {
    id: `scene-${scene.id}`,
    name: scene.title,
    durationMs,
    order,
    tracks: [backgroundTrack, textTrack],
    backgroundColor: "#101722"
  };
}

export function migrateLegacyProject(input: LegacyProjectInput, now = new Date().toISOString()): EditorProject {
  const scenes = input.scenes.map((scene, index) => createLegacyScene(scene, index));
  return {
    id: "nex-project-default",
    schemaVersion: EDITOR_SCHEMA_VERSION,
    name: input.name?.trim() || "Yangi Reels loyihasi",
    studioId: input.studioId ?? "TA",
    createdAt: now,
    updatedAt: now,
    width: 1080,
    height: 1920,
    fps: 30,
    durationMs: scenes.reduce((total, scene) => total + scene.durationMs, 0),
    scenes,
    settings: {
      animationProfile: input.animationProfile ?? "Liquid Metal",
      backgroundMode: "hybrid",
      autoSave: true
    }
  };
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isString = (value: unknown): value is string => typeof value === "string";
const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);
const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";
const isOneOf = <T extends string>(value: unknown, values: readonly T[]): value is T =>
  typeof value === "string" && values.includes(value as T);
const isPrimitiveRecord = (value: unknown): value is Record<string, string | number | boolean | null> =>
  isRecord(value) && Object.values(value).every(item =>
    item === null || isString(item) || isBoolean(item) || isFiniteNumber(item)
  );

function isTransform(value: unknown): value is Transform {
  if (!isRecord(value) || !isRecord(value.anchor)) return false;
  const width = value.width;
  const height = value.height;
  const opacity = value.opacity;
  return ["x", "y", "width", "height", "rotation", "scaleX", "scaleY", "opacity"].every(key =>
    isFiniteNumber(value[key])
  ) && isFiniteNumber(value.anchor.x) && isFiniteNumber(value.anchor.y)
    && isBoolean(value.visible) && isBoolean(value.locked)
    && isFiniteNumber(width) && width >= 0
    && isFiniteNumber(height) && height >= 0
    && isFiniteNumber(opacity) && opacity >= 0 && opacity <= 1;
}

function isStyle(value: unknown): value is ElementStyle {
  if (!isRecord(value) || !isString(value.fill) || !isString(value.stroke)
    || !isFiniteNumber(value.strokeWidth) || value.strokeWidth < 0) return false;
  if (value.gradient !== undefined) {
    if (!isRecord(value.gradient) || !isFiniteNumber(value.gradient.angle)
      || !Array.isArray(value.gradient.stops)
      || !value.gradient.stops.every(stop => isRecord(stop)
        && isString(stop.color) && isFiniteNumber(stop.position)
        && stop.position >= 0 && stop.position <= 1)) return false;
  }
  const shadow = value.shadow;
  if (shadow !== undefined) {
    if (!isRecord(shadow) || !isString(shadow.color)) return false;
    const shadowRecord = shadow as Record<string, unknown>;
    if (!["blur", "offsetX", "offsetY"].every(key => isFiniteNumber(shadowRecord[key]))) return false;
  }
  if (value.fontFamily !== undefined && !isString(value.fontFamily)) return false;
  if (value.fontSize !== undefined && (!isFiniteNumber(value.fontSize) || value.fontSize <= 0)) return false;
  if (value.fontWeight !== undefined && !isFiniteNumber(value.fontWeight)) return false;
  if (value.textAlign !== undefined && !isOneOf(value.textAlign, ["left", "center", "right"])) return false;
  if (value.lineHeight !== undefined && !isFiniteNumber(value.lineHeight)) return false;
  if (value.letterSpacing !== undefined && !isFiniteNumber(value.letterSpacing)) return false;
  if (value.borderRadius !== undefined && !isFiniteNumber(value.borderRadius)) return false;
  if (value.material !== undefined && !isOneOf(value.material, ["flat", "glass", "chrome", "liquid-metal"])) return false;
  return true;
}

function isKeyframe(value: unknown): value is Keyframe {
  return isRecord(value) && isString(value.id) && isFiniteNumber(value.timeMs)
    && value.timeMs >= 0
    && isOneOf(value.interpolation, ["linear", "hold", "bezier"])
    && (value.easing === undefined || isOneOf(value.easing, ["linear", "ease-in", "ease-out", "ease-in-out", "step"]))
    && (value.bezier === undefined || (Array.isArray(value.bezier)
      && value.bezier.length === 4 && value.bezier.every(isFiniteNumber)));
}

function isEffect(value: unknown): value is ElementEffect {
  return isRecord(value) && isString(value.id)
    && isOneOf(value.type, ["fade", "slide", "scale", "rotate", "blur", "glow", "shadow", "liquid", "parallax", "custom"])
    && isBoolean(value.enabled)
    && isOneOf(value.phase, ["in", "out", "loop", "whole"])
    && isFiniteNumber(value.startMs) && value.startMs >= 0
    && isFiniteNumber(value.durationMs) && value.durationMs >= 0
    && isOneOf(value.easing, ["linear", "ease-in", "ease-out", "ease-in-out", "step"])
    && isFiniteNumber(value.intensity)
    && isPrimitiveRecord(value.parameters);
}

function isElement(value: unknown): value is EditorElement {
  if (!isRecord(value) || !isString(value.id) || !isString(value.name)
    || !isTransform(value.transform) || !isStyle(value.style)
    || !Array.isArray(value.effects) || !value.effects.every(isEffect)
    || !Array.isArray(value.animatedProperties)
    || !value.animatedProperties.every(property => isRecord(property)
      && isString(property.path) && Array.isArray(property.keyframes)
      && property.keyframes.every(isKeyframe))
    || !isPrimitiveRecord(value.metadata)) return false;

  switch (value.kind) {
    case "text": return isString(value.content);
    case "shape": return isOneOf(value.shape, ["rectangle", "ellipse", "line"]);
    case "image": return isString(value.source) && isOneOf(value.fit, ["cover", "contain", "fill"]);
    case "video": return isString(value.source) && isBoolean(value.muted);
    case "background-2d": return isOneOf(value.backgroundType, ["solid", "gradient", "image", "pattern"])
      && isString(value.motion);
    case "background-3d": {
      const camera = value.camera;
      if (!isString(value.preset) || !isString(value.fallbackColor) || !isRecord(camera)) return false;
      const cameraRecord = camera as Record<string, unknown>;
      return ["zoom", "depth", "rotationX", "rotationY"].every(key => isFiniteNumber(cameraRecord[key]));
    }
    case "logo": return isString(value.brand);
    default: return false;
  }
}

function isClip(value: unknown, sceneDurationMs: number, elementIds: Set<string>): value is Clip {
  return isRecord(value) && isString(value.id) && isString(value.elementId)
    && elementIds.has(value.elementId)
    && isFiniteNumber(value.startMs) && value.startMs >= 0
    && isFiniteNumber(value.endMs) && value.endMs >= value.startMs
    && value.endMs <= sceneDurationMs
    && isFiniteNumber(value.sourceStartMs) && value.sourceStartMs >= 0
    && isFiniteNumber(value.sourceEndMs) && value.sourceEndMs >= value.sourceStartMs
    && isBoolean(value.enabled) && isFiniteNumber(value.zIndex);
}

function isTrack(value: unknown, sceneDurationMs: number): value is Track {
  if (!isRecord(value) || !isString(value.id) || !isString(value.name)
    || !isOneOf(value.kind, ["background", "video", "image", "text", "shape", "effect", "audio"])
    || !isBoolean(value.enabled) || !isBoolean(value.muted) || !isBoolean(value.locked)
    || !Array.isArray(value.elements) || !value.elements.every(isElement)
    || !Array.isArray(value.clips)) return false;
  const elementIds = new Set(value.elements.map(element => (element as EditorElement).id));
  if (elementIds.size !== value.elements.length) return false;
  return value.clips.every(clip => isClip(clip, sceneDurationMs, elementIds));
}

function isScene(value: unknown): value is Scene {
  if (!isRecord(value) || !isString(value.id) || !isString(value.name)
    || !isFiniteNumber(value.durationMs) || value.durationMs <= 0
    || !Number.isInteger(value.order) || !isString(value.backgroundColor)
    || !Array.isArray(value.tracks)) return false;
  const durationMs = value.durationMs;
  return value.tracks.every(track => isTrack(track, durationMs));
}

export function isEditorProject(value: unknown): value is EditorProject {
  if (!isRecord(value) || value.schemaVersion !== EDITOR_SCHEMA_VERSION
    || !isString(value.id) || !isString(value.name)
    || !isOneOf(value.studioId, ["TA", "FM", "PA", "MI"])
    || !isString(value.createdAt) || !isString(value.updatedAt)
    || !isFiniteNumber(value.width) || value.width <= 0
    || !isFiniteNumber(value.height) || value.height <= 0
    || !isFiniteNumber(value.fps) || value.fps <= 0
    || !isFiniteNumber(value.durationMs) || value.durationMs < 0
    || !Array.isArray(value.scenes) || !value.scenes.every(isScene)
    || !isRecord(value.settings)
    || !isString(value.settings.animationProfile)
    || !isOneOf(value.settings.backgroundMode, ["2d", "3d", "hybrid"])
    || !isBoolean(value.settings.autoSave)) return false;

  const sceneIds = new Set(value.scenes.map(scene => (scene as Scene).id));
  if (sceneIds.size !== value.scenes.length) return false;
  const actualDuration = value.scenes.reduce((total, scene) => total + (scene as Scene).durationMs, 0);
  if (Math.abs(actualDuration - value.durationMs) > 1) return false;

  const allIds = new Set<string>([value.id]);
  for (const scene of value.scenes as Scene[]) {
    for (const track of scene.tracks) {
      for (const item of [track.id, ...track.clips.map(clip => clip.id), ...track.elements.map(element => element.id)]) {
        if (allIds.has(item)) return false;
        allIds.add(item);
      }
    }
  }
  return true;
}

export function loadEditorProject(storage?: Pick<Storage, "getItem">): EditorProject | null {
  try {
    const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
    if (!target) return null;
    const raw = target.getItem(EDITOR_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isEditorProject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveEditorProject(
  project: EditorProject,
  storage?: Pick<Storage, "setItem">,
  now = new Date().toISOString()
): EditorProject {
  const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!target) throw new Error("Local storage is not available in this environment.");
  const updated: EditorProject = { ...project, updatedAt: now };
  if (!isEditorProject(updated)) {
    throw new Error("Invalid editor project: nested project data failed validation.");
  }
  target.setItem(EDITOR_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function projectToLegacyScenes(project: EditorProject): LegacyScene[] {
  return [...project.scenes]
    .sort((a, b) => a.order - b.order)
    .map((scene, index) => {
      const textElements = scene.tracks
        .flatMap(track => track.elements)
        .filter((element): element is TextElement => element.kind === "text");
      const titleElement = textElements.find(element => element.name === "Sarlavha") ?? textElements[0];
      const subtitleElement = textElements.find(element => element.name === "Izoh") ?? textElements[1];
      const numericId = Number(scene.id.replace(/^scene-/, ""));
      return {
        id: Number.isFinite(numericId) ? numericId : index + 1,
        title: titleElement?.content ?? scene.name,
        subtitle: subtitleElement?.content ?? "",
        duration: Math.max(1, Math.round(scene.durationMs / 1000))
      };
    });
}

export function createInitialEditorProject(studioId: StudioId = "TA"): EditorProject {
  const legacyScenes: LegacyScene[] = [
    { id: 1, title: "Kirish", subtitle: "Diqqatni jalb qilish", duration: 5 },
    { id: 2, title: "Asosiy fikr", subtitle: "Mazmunni ochish", duration: 8 },
    { id: 3, title: "Izoh", subtitle: "Dalil va kontekst", duration: 9 },
    { id: 4, title: "Xulosa", subtitle: "Asosiy xabar", duration: 6 },
    { id: 5, title: "Savol", subtitle: "Auditoriya bilan aloqa", duration: 5 },
    { id: 6, title: "NEX outro", subtitle: "Brend yakuni", duration: 5 }
  ];
  return migrateLegacyProject({ studioId, scenes: legacyScenes });
}
