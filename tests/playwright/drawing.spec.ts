import { test, expect } from '@playwright/test';

test('AOI from localStorage loads', async ({ page }) => {
  const sample = [{
    id: 'aoi-1',
    name: 'Sample AOI',
    createdAt: new Date().toISOString(),
    geojson: {
      type: 'Feature',
      properties: {},
      geometry: { type: 'Point', coordinates: [10.4, 51.1] }
    }
  }];

  // Inject AOIs before page load
  await page.addInitScript(value => {
    localStorage.setItem('aoi_map_app_storage_v1', JSON.stringify(value));
  }, sample);

  await page.goto('/');

  // 👉 open sidebar (because AOIs appear there)
  await page.getByRole('button', { name: 'Toggle sidebar' }).click();

  // 👉 Now verify AOI shows up
  await expect(page.getByText('Sample AOI')).toBeVisible();
});
