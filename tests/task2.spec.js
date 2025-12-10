import { test, expect } from '@playwright/test';

test('Add to cart', async ({ page }) => {

  await page.goto('http://automationexercise.com/');
 
  await expect(page).toHaveURL('https://automationexercise.com/');

  
  const Products = page.getByRole('link',{name: 'Products'});
  
  await Products.click()

  
  await expect(page).toHaveURL('https://automationexercise.com/products');

  
  await page.locator('[data-product-id="1"]').first().click();

  await expect(page.getByText('Added!')).toBeVisible();

  
  const ContinueShoppingButton = page.getByRole('button',{name:'Continue shopping'});

  await ContinueShoppingButton.click();

  await page.locator('[data-product-id="2"]').first().click();

  await expect(page.getByText('Added!')).toBeVisible();

  await ContinueShoppingButton.click()
  
  const cartLink = page.getByRole('link',{name:'Cart'});

  await cartLink.click()

});