import { test, expect } from '@playwright/test';

test.describe('Search Flow', () => {
  test('User can search for a product and see results', async ({ page }) => {
    // Navigate to homepage
    await page.goto('/');

    // Locate the search input and type a query
    const searchInput = page.getByPlaceholder('Search products...');
    await searchInput.waitFor({ state: 'visible' });
    await searchInput.fill('laptop');
    await searchInput.press('Enter');

    // Verify search results are displayed
    const resultsContainer = page.locator('[data-testid="search-results"]');
    await expect(resultsContainer).toBeVisible({ timeout: 10000 });
    
    // Check performance - search should ideally resolve quickly
    // This is more of an assertion on UI state than true perf testing, 
    // but Playwright can fail if it takes too long.
    const items = page.locator('[data-testid="product-card"]');
    await expect(items.first()).toBeVisible();
    expect(await items.count()).toBeGreaterThan(0);
  });

  test('Search handles empty results gracefully', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.getByPlaceholder('Search products...');
    await searchInput.fill('asdjkasdkljqwkejqwke'); // random string
    await searchInput.press('Enter');

    const noResultsMsg = page.getByText('No products found');
    await expect(noResultsMsg).toBeVisible();
  });
});
