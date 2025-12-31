import { test, expect } from '@playwright/test';

test('Add and remove checkbox dynamically', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  await page.click('button:text("Remove")');
  await page.waitForSelector('#message');
  await expect(page.locator('#message')).toHaveText('It\'s gone!');


  await page.click('button:text("Add")');
  await page.waitForSelector('#message');
  await expect(page.locator('#message')).toHaveText('It\'s back!');
});
