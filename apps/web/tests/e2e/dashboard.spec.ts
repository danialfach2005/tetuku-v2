import { test, expect } from '@playwright/test';

test.describe('Dashboard Flow', () => {
  // Use a logged-in state or mock auth for these tests
  test.beforeEach(async ({ page }) => {
    // Mock login by setting cookie or calling login endpoint
    // For this example, we'll navigate and assume a test user session
    await page.goto('/login');
    await page.getByPlaceholder('Email').fill('test@user.com');
    await page.getByPlaceholder('Password').fill('password123');
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.waitForURL('/dashboard');
  });

  test('Dashboard loads and displays analytics', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Verify key analytics cards
    await expect(page.locator('text="Total Clicks"')).toBeVisible();
    await expect(page.locator('text="Revenue"')).toBeVisible();
    
    // Verify recommendations section
    const recsSection = page.locator('[data-testid="dashboard-recommendations"]');
    await expect(recsSection).toBeVisible();
  });

  test('Dashboard performance metrics', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Expect dashboard to load in under 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });
  
  test('RLS prevents seeing other users data (Security)', async ({ page, request }) => {
    // Try to fetch data for another user's ID
    const response = await request.get('/api/dashboard/stats?userId=another-user-id');
    // Should get forbidden or unauthorized due to RLS
    expect([401, 403]).toContain(response.status());
  });
});
