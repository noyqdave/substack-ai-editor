/**
 * Chrome extension messaging (tabs, content script).
 * TDD: mock chrome.runtime / chrome.tabs in tests.
 */

export async function getActiveTabId() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab?.id;
}

export async function sendToTab(tabId, message) {
  return await chrome.tabs.sendMessage(tabId, message);
}

export function onMessage(handler) {
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    handler(msg, sender, sendResponse);
    return true;
  });
}
