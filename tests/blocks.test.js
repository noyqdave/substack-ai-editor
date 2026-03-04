import { describe, it, expect } from "vitest";
import { normalizeBlock } from "../src/core/blocks.js";

describe("normalizeBlock", () => {
  it("returns a canonical shape with only id, type, and text", () => {
    const out = normalizeBlock({ id: "b1", type: "p", text: "Hi", domPath: "#pm > p:nth-child(1)" });
    expect(out).toEqual({ id: "b1", type: "p", text: "Hi" });
    expect(Object.keys(out)).toEqual(["id", "type", "text"]);
  });

  it("returns default shape for null/undefined", () => {
    expect(normalizeBlock(null)).toEqual({ id: "", type: "p", text: "" });
    expect(normalizeBlock(undefined)).toEqual({ id: "", type: "p", text: "" });
  });

  it("fills missing id, type, text with defaults", () => {
    expect(normalizeBlock({})).toEqual({ id: "", type: "p", text: "" });
    expect(normalizeBlock({ id: "b1" })).toEqual({ id: "b1", type: "p", text: "" });
    expect(normalizeBlock({ type: "h1", text: "Hi" })).toEqual({
      id: "",
      type: "h1",
      text: "Hi"
    });
  });

  it("preserves id, type, text when present", () => {
    expect(
      normalizeBlock({ id: "b2", type: "blockquote", text: "Quote." })
    ).toEqual({ id: "b2", type: "blockquote", text: "Quote." });
  });
});
