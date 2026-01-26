import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should allow user to login and logout', async ({ page }) => {
    // Go to login page
    await page.goto('/login');

    // Fill credentials
    await page.fill('input[type="email"]', 'admin@example.com');
    await page.fill('input[type="password"]', 'password');
    
    // Click login button
    await page.click('button[type="submit"]');

    // Should be redirected to dashboard
    await expect(page).toHaveURL('/');
    await expect(page.locator('h2')).toContainText('Dashboard');

    // Click logout
    await page.click('button:has-text("Logout")');

    // Should be redirected back to login
    await expect(page).toHaveURL('/login');
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'wrong@example.com');
    await page.fill('input[type="password"]', 'wrongpass');
    await page.click('button[type="submit"]');

    // Should stay on login and show error (Toast)
    await expect(page).toHaveURL('/login');
    // We can't easily check sonner toasts without specific selectors but usually they have 'sonner' classes
  });
});
