/**
 * Core diff/apply logic (pure, no DOM).
 * TDD: add functions and tests in tests/diff.test.js
 */

export function applyBlockTextChange(oldText, newText) {
  if (newText == null) return oldText;
  return String(newText).trim();
}
