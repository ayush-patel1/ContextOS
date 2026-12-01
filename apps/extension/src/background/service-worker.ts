import type { ExtensionMessage, Platform } from "../shared/types";

const API_BASE = import.meta.env.VITE_CONTEXTOS_API_URL ?? "http://localhost:8787";
const PLATFORM_URLS: Record<Exclude<Platform, "unknown">, string> = {
  chatgpt: "https://chatgpt.com/",
  claude: "https://claude.ai/new",
  gemini: "https://gemini.google.com/app",
  perplexity: "https://www.perplexity.ai/",
};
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

async function sendToContentScript<T>(tabId: number, message: unknown): Promise<T> {
  try {
    return await chrome.tabs.sendMessage(tabId, message) as T;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    if (!detail.includes("Receiving end does not exist") &&
        !detail.includes("Could not establish connection")) {
      throw error;
    }
    await chrome.scripting.executeScript({ target: { tabId }, files: ["content.js"] });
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

function waitForTabComplete(tabId: number, timeoutMs = 25000): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      chrome.tabs.onUpdated.removeListener(onUpdated);
      reject(new Error("The destination AI page took too long to load. Please try again."));
    }, timeoutMs);
    const onUpdated = (updatedTabId: number, changeInfo: chrome.tabs.TabChangeInfo) => {
      if (updatedTabId === tabId && changeInfo.status === "complete") {
        clearTimeout(timeout);
        chrome.tabs.onUpdated.removeListener(onUpdated);
        resolve();
      }
    };
    chrome.tabs.onUpdated.addListener(onUpdated);
  });
}

async function transferHandoff(
  destination: Exclude<Platform, "unknown">,
  handoffText: string,
): Promise<void> {
  const tab = await getSupportedActiveTab();
  const destinationUrl = PLATFORM_URLS[destination];
  const navigationComplete = waitForTabComplete(tab.id!);
  await chrome.tabs.update(tab.id!, { url: destinationUrl, active: true });
  await navigationComplete;

  const result = await sendToContentScript<{ success: boolean; reason?: string }>(
    tab.id!,
    { type: "INSERT_PROMPT", prompt: handoffText },
  );
  if (!result?.success) throw new Error(result?.reason ?? "The handoff could not be inserted into the destination chat.");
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

  if (message.type === "TRANSFER_HANDOFF") {
    transferHandoff(message.destination, message.handoffText)
      .then(() => sendResponse({ ok: true }))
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
