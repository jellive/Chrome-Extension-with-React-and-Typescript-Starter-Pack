/**
 * Background script for Chrome Extension
 * This runs in the background and handles extension-wide logic
 */

// Type-safe message handler
interface MessagePayload {
  type: string;
  data?: unknown;
}

// Listen for extension installation or update
chrome.runtime.onInstalled.addListener((details: chrome.runtime.InstalledDetails) => {
  console.log('Extension installed/updated:', details.reason);

  if (details.reason === 'install') {
    console.log('Extension installed for the first time');
  } else if (details.reason === 'update') {
    console.log('Extension updated to version:', chrome.runtime.getManifest().version);
  }
});

// Message handler with type safety
chrome.runtime.onMessage.addListener(
  (
    message: MessagePayload,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: unknown) => void
  ): boolean => {
    console.log('Message received in background:', message, 'from:', sender);

    // Handle different message types
    switch (message.type) {
      case 'ping':
        sendResponse({ type: 'pong', timestamp: Date.now() });
        break;
      default:
        sendResponse({ error: 'Unknown message type' });
    }

    // Return true to indicate async response
    return true;
  }
);

console.log('Background script loaded successfully');
