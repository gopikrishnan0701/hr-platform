import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const url = process.env.TEST_URL || 'http://localhost:5173/';
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  const logs = [];
  let pageErrors = [];

  page.on('console', (msg) => {
    logs.push({ type: 'console', text: msg.text(), location: msg.location() });
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  try {
    const response = await page.goto(url, { waitUntil: 'networkidle' , timeout: 15000});
    // wait a little for any dynamic JS runtime errors
    await page.waitForTimeout(1500);

    await page.screenshot({ path: 'playwright-screenshot.png', fullPage: true });

    const result = { url, status: response && response.status(), logs, pageErrors };
    fs.writeFileSync('playwright-results.json', JSON.stringify(result, null, 2));

    console.log('Playwright check finished. Results written to playwright-results.json');

    if (pageErrors.length || logs.some(l => l.text && /Invalid hook call|Error|TypeError|Uncaught/i.test(l.text))) {
      console.error('Errors detected:', { pageErrors, logs });
      await browser.close();
      process.exit(2);
    } else {
      console.log('No runtime errors detected.');
      await browser.close();
      process.exit(0);
    }
  } catch (err) {
    console.error('Playwright test failed:', err);
    await browser.close();
    process.exit(3);
  }
})();