import { test } from '@playwright/test';

test('capture console errors', async ({ page }) => {
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log(`BROWSER CONSOLE ERROR: ${msg.text()}`);
    } else {
      console.log(`BROWSER CONSOLE: ${msg.text()}`);
    }
  });

  page.on('pageerror', exception => {
    console.log(`BROWSER UNCAUGHT EXCEPTION: ${exception}`);
  });

  console.log('Navigating to local server...');
  await page.goto('http://localhost:8080/');
  
  // Wait a bit to let React mount and potentially crash
  await page.waitForTimeout(3000);
  console.log('Done waiting.');
});
