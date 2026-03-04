/**
 * Substack editor DOM: finding title, body, blocks, applying text.
 * All functions take a document (or root element) for testability.
 */

const BLOCK_TAGS = ["p", "h1", "h2", "h3", "blockquote", "ul", "ol"];
const PM_ID = "pm";

export function findTitle(doc = document) {
  const h1 = doc.querySelector("h1");
  if (h1?.innerText?.trim()) return h1.innerText.trim();

  const titleEl =
    doc.querySelector('textarea[placeholder*="Title"]') ||
    doc.querySelector('textarea[name="title"]') ||
    doc.querySelector('h1[contenteditable="true"]');

  return titleEl?.value?.trim() || titleEl?.innerText?.trim() || "";
}

export function findBodyText(doc = document) {
  const pm = doc.querySelector(".ProseMirror");
  if (pm?.innerText?.trim()) return pm.innerText.trim();

  const editor =
    doc.querySelector('[role="textbox"]') ||
    doc.querySelector('[contenteditable="true"]');

  return editor?.innerText?.trim() || "";
}

export function extractBlocks(doc = document) {
  const pm = doc.querySelector(".ProseMirror");
  if (!pm) return [];
  if (!pm.id) pm.id = PM_ID;

  const blocks = [];
  const children = Array.from(pm.children);

  children.forEach((el, idx) => {
    const type = el.tagName.toLowerCase();
    if (!BLOCK_TAGS.includes(type)) return;

    if (type === "ul" || type === "ol") {
      const items = Array.from(el.querySelectorAll(":scope > li"));
      items.forEach((li, liIdx) => {
        const text = (li.innerText || "").trim();
        if (!text) return;
        blocks.push({
          id: `b${idx}_li${liIdx}`,
          type: "li",
          text,
          domPath: `#${PM_ID} > ${type}:nth-child(${idx + 1}) > li:nth-child(${liIdx + 1})`
        });
      });
      return;
    }

    const text = (el.innerText || "").trim();
    if (!text) return;

    blocks.push({
      id: `b${idx}`,
      type,
      text,
      domPath: `#${PM_ID} > ${type}:nth-child(${idx + 1})`
    });
  });

  return blocks;
}

export function applyBlockText(doc, domPath, newText) {
  const el = doc.querySelector(domPath);
  if (!el) return { ok: false, error: "Block not found for domPath: " + domPath };
  el.innerText = newText;
  return { ok: true };
}
