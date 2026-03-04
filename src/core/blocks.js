/**
 * Core block shape and pure helpers (no DOM).
 * TDD: add functions and tests in tests/blocks.test.js
 */

export function normalizeBlock(block) {
  if (block == null) return { id: "", type: "p", text: "" };
  return {
    id: block.id ?? "",
    type: block.type ?? "p",
    text: block.text ?? ""
  };
}
