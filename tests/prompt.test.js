import { describe, it, expect } from "vitest";
import { buildEditPrompt } from "../src/core/prompt.js";

describe("buildEditPrompt", () => {
  it("includes audience, instruction, and block content", () => {
    const prompt = buildEditPrompt({
      audience: "people new to product discovery",
      instruction: "Tighten by ~20% but keep tone.",
      block: { id: "b3", type: "p", text: "Hello world." }
    });

    expect(prompt).toContain("people new to product discovery");
    expect(prompt).toContain("Tighten by ~20% but keep tone.");
    expect(prompt).toContain("BLOCK (b3 • p):");
    expect(prompt).toContain("Hello world.");
  });

  it("defaults when audience/instruction are missing", () => {
    const prompt = buildEditPrompt({
      block: { id: "b1", type: "p", text: "Text." }
    });

    expect(prompt).toContain("Audience: general readers");
    expect(prompt).toContain("Task: Suggest improvements.");
  });
});