console.log("✅ content_script loaded", location.href);

import {
  findTitle,
  findBodyText,
  extractBlocks,
  applyBlockText
} from "./adapters/substack_dom.js";
import { onMessage } from "./adapters/chrome_messaging.js";

function snapshotDraft() {
  return {
    url: location.href,
    title: findTitle(document),
    bodyText: findBodyText(document),
    blocks: extractBlocks(document),
    capturedAt: new Date().toISOString()
  };
}

onMessage((msg, _sender, sendResponse) => {
  if (msg?.type === "GET_DRAFT_SNAPSHOT") {
    sendResponse({ ok: true, snapshot: snapshotDraft() });
    return;
  }

  if (msg?.type === "APPLY_BLOCK_TEXT") {
    const { domPath, newText } = msg;
    const result = applyBlockText(document, domPath, newText);
    if (!result.ok) {
      sendResponse({ ok: false, error: result.error });
      return;
    }
    sendResponse({ ok: true });
  }
});
