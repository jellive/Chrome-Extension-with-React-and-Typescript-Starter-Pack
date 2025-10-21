import './contentscript.scss';

/**
 * Content script for Chrome Extension
 * This runs in the context of web pages
 */

class ContentScriptManager {
  private initialized = false;

  constructor() {
    this.init();
  }

  private init(): void {
    if (this.initialized) {
      return;
    }

    console.log('Content script initializing on:', window.location.href);
    this.setupMessageListener();
    this.initialized = true;
  }

  private setupMessageListener(): void {
    chrome.runtime.onMessage.addListener(
      (
        message: { type: string; data?: unknown },
        _sender: chrome.runtime.MessageSender,
        sendResponse: (response?: unknown) => void
      ): boolean => {
        console.log('Content script received message:', message);

        // Handle messages from background script or popup
        switch (message.type) {
          case 'ping':
            sendResponse({ type: 'pong', timestamp: Date.now() });
            break;
          default:
            sendResponse({ error: 'Unknown message type' });
        }

        return true;
      }
    );
  }

  // Example: Send message to background script
  public async sendToBackground(message: { type: string; data?: unknown }): Promise<unknown> {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(message, (response: unknown) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(response);
        }
      });
    });
  }
}

// Initialize content script
const contentScript = new ContentScriptManager();

// Export for testing
export { ContentScriptManager, contentScript };
