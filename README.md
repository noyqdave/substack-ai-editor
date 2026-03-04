# Substack AI Editor (Chrome Extension)

An MVP Chrome extension that adds an IDE-like side panel to Substack’s editor and can read the current draft (title + body + blocks) via a content script.

## Install (local)
1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the `src/` folder (or repo root, depending on your manifest paths)

## Dev loop
- Edit files
- Go to `chrome://extensions` → click **Reload (↻)**
- Refresh the Substack editor tab

## Notes
- Runs on `https://*.substack.com/publish/*`
- No LLM calls yet (snapshot + UI only)