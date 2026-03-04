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

  const nodes = pm.querySelectorAll("h1,h2,h3,p,li,blockquote");
  const blocks = [];
  nodes.forEach((el, idx) => {
    const text = (el.innerText || "").trim();
    if (!text) return;
    blocks.push({
      id: `b${idx}`,
      type: el.tagName.toLowerCase(),
      text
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
  }
});