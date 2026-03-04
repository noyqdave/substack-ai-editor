console.log("✅ sidepanel.js loaded");

async function getActiveTabId() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab?.id;
}

async function sendGetSnapshot(tabId) {
  return await chrome.tabs.sendMessage(tabId, { type: "GET_DRAFT_SNAPSHOT" });
}

async function requestSnapshot() {
  const tabId = await getActiveTabId();
  if (!tabId) throw new Error("No active tab found");

  try {
    const res = await sendGetSnapshot(tabId);
    if (!res?.ok) throw new Error("No ok response from content script");
    return res.snapshot;
  } catch (err) {
    const msg = err?.message || String(err);

    // If content script isn't injected, inject it and retry once
    if (msg.includes("Receiving end does not exist")) {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ["src/content_script.js"]
      });

      const res2 = await sendGetSnapshot(tabId);
      if (!res2?.ok) throw new Error("Injected content script but still no response");
      return res2.snapshot;
    }

    throw err;
  }
}

function setSnapshotText(text) {
  const el = document.getElementById("snapshot");
  if (el) el.textContent = text;
}

document.addEventListener("DOMContentLoaded", () => {
  const refreshBtn = document.getElementById("refresh");
  if (!refreshBtn) {
    console.error("❌ Refresh button (#refresh) not found in sidepanel.html");
    return;
  }

  refreshBtn.addEventListener("click", async () => {
    console.log("🔁 Refresh clicked");
    setSnapshotText("Loading…");

    try {
      const snap = await requestSnapshot();
      setSnapshotText(JSON.stringify(snap, null, 2));
    } catch (e) {
      console.error(e);
      setSnapshotText("ERROR:\n" + (e?.message || String(e)));
    }
  });
});