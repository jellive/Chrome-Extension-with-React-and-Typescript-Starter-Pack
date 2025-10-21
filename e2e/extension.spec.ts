import { test, expect, chromium, type BrowserContext } from '@playwright/test';
import path from 'path';

test.describe('Chrome Extension E2E Tests', () => {
  let context: BrowserContext;

  test.beforeAll(async () => {
    // Path to your extension's dist folder
    const pathToExtension = path.join(__dirname, '..', 'dist');

    // Launch browser with extension loaded
    context = await chromium.launchPersistentContext('', {
      headless: false, // Extensions don't work in headless mode
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
    });
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('extension loads successfully', async () => {
    // Get background page or service worker
    const backgroundPages = context.backgroundPages();

    // Wait for background page to load if not already loaded
    if (backgroundPages.length === 0) {
      await context.waitForEvent('backgroundpage');
    }

    expect(backgroundPages.length).toBeGreaterThan(0);
  });

  test('popup opens and displays content', async () => {
    // Create a new page
    const page = await context.newPage();

    // Navigate to a test page (you can use any URL)
    await page.goto('https://example.com');

    // This is a placeholder test
    // In a real scenario, you would:
    // 1. Click the extension icon
    // 2. Check if popup opens
    // 3. Verify popup content

    expect(page).toBeDefined();
  });

  test('content script injects into page', async () => {
    const page = await context.newPage();
    await page.goto('https://example.com');

    // This is a placeholder test
    // In a real scenario, you would check if your content script
    // has modified the page as expected

    const title = await page.title();
    expect(title).toBeTruthy();
  });
});
