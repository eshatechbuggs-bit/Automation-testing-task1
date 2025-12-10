import { test, expect } from '@playwright/test';

test('login user with correct email and password and delete account', async ({ page }) => {

  await page.goto('http://automationexercise.com/');
  await expect(page).toHaveURL('https://automationexercise.com/');

  await page.getByRole('link', { name: 'Login' }).click();
  await expect(page.getByText('Login to your account')).toBeVisible();

  await page.locator('[data-qa="login-email"]').fill('MyEmail@example.com');
  await page.locator('[data-qa="login-password"]').fill('1234');
  await page.locator('[data-qa="login-button"]').click();

  await expect(page.getByText('Logged in as')).toBeVisible();

  await page.getByRole('link', { name: 'Delete Account' }).click();


  await expect(page.getByText('Account Deleted!')).toBeVisible();

});