import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('legacy routes redirect', async ({ page }) => {
  await page.goto('/skills');
  await expect(page).toHaveURL(/\/journey\/?$/);
});

test('unknown routes show not-found page', async ({ page }) => {
  await page.goto('/definitely-not-a-real-route');
  await expect(page.getByRole('link', { name: 'Return Home' })).toBeVisible();
});

test('invalid post id returns a 404', async ({ page }) => {
  const response = await page.goto('/posts/999999');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Return Home' })).toBeVisible();
});
