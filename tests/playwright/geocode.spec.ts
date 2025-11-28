import { test, expect } from '@playwright/test';

test('Search UI visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByPlaceholder('Search (e.g., Berlin)')).toBeVisible();
});
