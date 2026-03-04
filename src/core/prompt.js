export function buildEditPrompt({ audience, instruction, block }) {
  const a = audience?.trim() || "general readers";
  const instr = instruction?.trim() || "Suggest improvements.";

  const meta = block
    ? `BLOCK (${block.id || "unknown"} • ${block.type || "unknown"}):`
    : "BLOCK:";

  const text = block?.text || "";

  return [
    "You are my writing coach/editor.",
    `Audience: ${a}`,
    `Task: ${instr}`,
    "",
    "Constraints:",
    "- Keep meaning the same.",
    "- Prefer concise, clear language.",
    "- Return ONLY the revised block text (no commentary).",
    "",
    meta,
    text
  ].join("\n");
}