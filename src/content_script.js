console.log("✅ content_script loaded", location.href);

function findTitle() {
  const h1 = document.querySelector("h1");
  if (h1?.innerText?.trim()) return h1.innerText.trim();

  const titleEl =
    document.querySelector('textarea[placeholder*="Title"]') ||
    document.querySelector('textarea[name="title"]') ||
    document.querySelector('h1[contenteditable="true"]');

  return titleEl?.value?.trim() || titleEl?.innerText?.trim() || "";
}

function findBodyText() {
  const pm = document.querySelector(".ProseMirror");
  if (pm?.innerText?.trim()) return pm.innerText.trim();

  const editor =
    document.querySelector('[role="textbox"]') ||
    document.querySelector('[contenteditable="true"]');

  return editor?.innerText?.trim() || "";
}

function extractBlocks() {

const pm = document.querySelector(".ProseMirror");
if (!pm) return [];

const pm = document.querySelector(".ProseMirror");
if (pm && !pm.id) pm.id = "pm";

  const blocks = [];
  const children = Array.from(pm.children); // only top-level blocks

  children.forEach((el, idx) => {
    const type = el.tagName.toLowerCase();

    // Keep common block types; skip toolbars/widgets/etc.
    if (!["p", "h1", "h2", "h3", "blockquote", "ul", "ol"].includes(type)) return;

    // For lists, capture each li as its own block (top-level list items)
    if (type === "ul" || type === "ol") {
      const items = Array.from(el.querySelectorAll(":scope > li"));
      items.forEach((li, liIdx) => {
        const text = (li.innerText || "").trim();
        if (!text) return;
        blocks.push({
          id: `b${idx}_li${liIdx}`,
          type: "li",
          text,
          domPath: `#pm > ${type}:nth-child(${idx + 1}) > li:nth-child(${liIdx + 1})`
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
      domPath: `#pm > ${type}:nth-child(${idx + 1})`
    });
  });

  return blocks;
}

function snapshotDraft() {
  return {
    url: location.href,
    title: findTitle(),
    bodyText: findBodyText(),
    blocks: extractBlocks(),
    capturedAt: new Date().toISOString()
  };
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "GET_DRAFT_SNAPSHOT") {
    sendResponse({ ok: true, snapshot: snapshotDraft() });
    return;
  }

  if (msg?.type === "APPLY_BLOCK_TEXT") {
    const { domPath, newText } = msg;
    const el = document.querySelector(domPath);
    if (!el) {
      sendResponse({ ok: false, error: "Block not found for domPath: " + domPath });
      return;
    }

    // MVP: replace text content
    el.innerText = newText;

    sendResponse({ ok: true });
  }
});