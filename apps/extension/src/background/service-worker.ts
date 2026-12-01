import type { ExtensionMessage } from "../shared/types";

const API_BASE = import.meta.env.VITE_CONTEXTOS_API_URL ?? "http://localhost:8787";
const SUPPORTED_HOSTS = [
  "chatgpt.com",
  "chat.openai.com",
  "claude.ai",
  "gemini.google.com",
  "www.perplexity.ai",
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => undefined);
});

/**
 * Send a message to a supported AI tab. If the tab was already open when
 * the extension was installed/reloaded, its static content script may not
 * be present yet. Inject the packaged content script once and retry.
 */
async function sendToContentScript<T>(tabId: number, message: unknown): Promise<T> {
  try {
    return await chrome.tabs.sendMessage(tabId, message) as T;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    if (!detail.includes("Receiving end does not exist") &&
        !detail.includes("Could not establish connection")) {
      throw error;
    }

    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"],
    });

    return await chrome.tabs.sendMessage(tabId, message) as T;
  }
}

async function getSupportedActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  const tab = tabs[0];
  if (!tab?.id || !tab.url) throw new Error("No active browser tab was found.");

  const host = new URL(tab.url).hostname;
  if (!SUPPORTED_HOSTS.includes(host)) {
    throw new Error("Open a ChatGPT, Claude, Gemini or Perplexity conversation tab first.");
  }

  return tab;
}

chrome.runtime.onMessage.addListener((message: ExtensionMessage, _sender, sendResponse) => {
  if (message.type === "OPTIMIZE_ACTIVE_PROMPT") {
    fetch(`${API_BASE}/api/v1/prompts/optimize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: message.prompt,
        mode: message.mode ?? "smart",
        taskType: "general",
      }),
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data?.error ?? "Prompt optimization failed.");
        sendResponse({ ok: true, data });
      })
      .catch((error: Error) => sendResponse({ ok: false, error: error.message }));
    return true;
  }

  if (message.type === "CAPTURE_ACTIVE_TAB") {
    getSupportedActiveTab()
      .then((tab) => sendToContentScript(tab.id!, { type: "CAPTURE_CONVERSATION" }))
      .then((data) => sendResponse({ ok: true, data }))
      .catch((error: Error) => sendResponse({ ok: false, error: error.message }));
    return true;
  }

  if (message.type === "INSERT_PROMPT") {
    getSupportedActiveTab()
      .then((tab) => sendToContentScript<{ success: boolean; reason?: string }>(
        tab.id!,
        { type: "INSERT_PROMPT", prompt: message.prompt },
      ))
      .then((result) => sendResponse({ ok: result.success, error: result.reason }))
      .catch((error: Error) => sendResponse({ ok: false, error: error.message }));
    return true;
  }

  if (message.type === "OPEN_SIDE_PANEL") {
    chrome.tabs.query({ active: true, lastFocusedWindow: true })
      .then((tabs) => tabs[0]?.windowId !== undefined
        ? chrome.sidePanel.open({ windowId: tabs[0].windowId })
        : undefined)
      .catch(() => undefined);
    sendResponse({ ok: true });
    return false;
  }

  return false;
});
