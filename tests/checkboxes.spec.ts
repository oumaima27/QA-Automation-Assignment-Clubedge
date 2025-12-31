import { test, expect } from '@playwright/test';

test('Check checkboxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  
  const checkbox1 = page.locator('form#checkboxes input:nth-child(1)');
  const checkbox2 = page.locator('form#checkboxes input:nth-child(3)');

  
  await checkbox1.check();
  await checkbox2.uncheck();

  expect(await checkbox1.isChecked()).toBe(true);
  expect(await checkbox2.isChecked()).toBe(false);
});
