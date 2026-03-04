import { describe, it, expect } from "vitest";
import { applyBlockTextChange } from "../src/core/diff.js";

describe("applyBlockTextChange", () => {
  it("returns newText when both oldText and newText are provided", () => {
    expect(applyBlockTextChange("Hello.", "Hi there.")).toBe("Hi there.");
  });

  it("returns oldText when newText is undefined (no change)", () => {
    expect(applyBlockTextChange("Keep this.", undefined)).toBe("Keep this.");
  });

  it("returns oldText when newText is null (no change)", () => {
    expect(applyBlockTextChange("Keep this.", null)).toBe("Keep this.");
  });

  it("returns empty string when newText is empty (clear the block)", () => {
    expect(applyBlockTextChange("Some content.", "")).toBe("");
  });

  it("returns newText when oldText is undefined (e.g. new block)", () => {
    expect(applyBlockTextChange(undefined, "New content.")).toBe("New content.");
  });

  it("trims newText", () => {
    expect(applyBlockTextChange("Old.", "  Revised.  ")).toBe("Revised.");
  });
});
