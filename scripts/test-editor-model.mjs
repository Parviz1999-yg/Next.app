import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../src/model/editor.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext
  }
}).outputText;
const modelUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const model = await import(modelUrl);

const store = new Map();
const storage = {
  getItem: key => store.has(key) ? store.get(key) : null,
  setItem: (key, value) => store.set(key, value)
};

const original = model.createInitialEditorProject("FM");
assert.equal(model.isEditorProject(original), true, "initial project must satisfy schema");

const saved = model.saveEditorProject(original, storage, "2026-11-30T12:00:00.000Z");
assert.equal(saved.updatedAt, "2026-11-30T12:00:00.000Z");
const restored = model.loadEditorProject(storage);
assert.deepEqual(restored, saved, "save/load must preserve the complete project");
assert.deepEqual(model.projectToLegacyScenes(restored), model.projectToLegacyScenes(original));

const invalidNested = structuredClone(original);
invalidNested.scenes[0].tracks[0].clips[0].endMs = -1;
assert.equal(model.isEditorProject(invalidNested), false, "invalid nested clip time must be rejected");
assert.throws(
  () => model.saveEditorProject(invalidNested, storage),
  /failed validation/,
  "invalid projects must not be persisted"
);
assert.deepEqual(model.loadEditorProject(storage), saved, "failed save must leave prior valid data intact");

const invalidElement = structuredClone(original);
invalidElement.scenes[0].tracks[1].elements[0].transform.opacity = 4;
assert.equal(model.isEditorProject(invalidElement), false, "invalid element transform must be rejected");

const invalidReference = structuredClone(original);
invalidReference.scenes[0].tracks[0].clips[0].elementId = "missing-element";
assert.equal(model.isEditorProject(invalidReference), false, "orphan clips must be rejected");

store.set(model.EDITOR_STORAGE_KEY, JSON.stringify({ schemaVersion: 1, scenes: [{}] }));
assert.equal(model.loadEditorProject(storage), null, "malformed stored JSON shape must be ignored");

console.log("Editor model tests passed: schema, nested validation, persistence round-trip, invalid-save protection.");
