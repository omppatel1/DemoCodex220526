const { expect } = require('@playwright/test');
const { test } = require('./support/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Navigation and access control', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();
  });

  test('burger menu opens, closes, and navigates to all items @regression', async ({ page, inventoryPage }) => {
    await page.goto('/cart.html');
    await inventoryPage.openMenu();
    await inventoryPage.closeMenu();

    await inventoryPage.openMenu();
    await inventoryPage.allItemsLink.click();

    await inventoryPage.expectLoaded();
  });

  test('about menu item opens Sauce Labs site @regression', async ({ page, inventoryPage }) => {
    await inventoryPage.openMenu();
    await inventoryPage.aboutLink.click();

    await expect(page).toHaveURL(/saucelabs\.com/);
  });

  test('protected cart page redirects unauthenticated user to login @regression', async ({ page, loginPage, inventoryPage }) => {
    await inventoryPage.logout();

    await page.goto('/cart.html');

    await loginPage.expectError("Epic sadface: You can only access '/cart.html' when you are logged in.");
  });
});
