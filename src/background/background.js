// Background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('Smart Search & Note extension installed');
});

// Listener for messages from content script if needed in the future
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "search") {
        chrome.tabs.create({ url: request.url });
    }
});
