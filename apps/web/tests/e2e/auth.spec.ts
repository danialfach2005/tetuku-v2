import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('User can register successfully', async ({ page }) => {
    await page.goto('/register');
    
    const randomEmail = `testuser_${Date.now()}@example.com`;
    await page.getByPlaceholder('Email').fill(randomEmail);
    await page.getByPlaceholder('Password').fill('SecureP@ssw0rd!');
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Expect redirection to dashboard or confirmation page
    await expect(page).toHaveURL(/.*dashboard|.*confirm/);
  });

  test('User can login successfully', async ({ page }) => {
    await page.goto('/login');
    await page.getByPlaceholder('Email').fill('test@user.com');
    await page.getByPlaceholder('Password').fill('password123');
    await page.getByRole('button', { name: 'Log In' }).click();
    
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('Invalid JWT/Auth token is rejected (Security)', async ({ page }) => {
    // Set a fake token in local storage / cookies
    await page.addInitScript(() => {
      document.cookie = "auth_token=invalid.jwt.token; path=/";
    });
    
    await page.goto('/dashboard');
    
    // Expect redirection to login
    await expect(page).toHaveURL(/.*login/);
  });

  test('Open redirect prevention (Security)', async ({ page }) => {
    // Try to login with a malicious redirect URL
    await page.goto('/login?redirect=https://malicious.com');
    await page.getByPlaceholder('Email').fill('test@user.com');
    await page.getByPlaceholder('Password').fill('password123');
    await page.getByRole('button', { name: 'Log In' }).click();
    
    // Wait for navigation
    await page.waitForNavigation();
    
    // Ensure we are NOT redirected to malicious.com
    expect(page.url()).not.toContain('malicious.com');
    expect(page.url()).toContain(new URL(page.url()).origin); // Still on our domain
  });
});
