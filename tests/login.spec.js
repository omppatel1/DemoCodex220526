const { expect } = require('@playwright/test');
const { test } = require('./support/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.expectLoaded();
  });

  test('standard user can login and see inventory page @smoke @regression', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    await inventoryPage.expectLoaded();
  });

  test('locked out user cannot login @regression', async ({ loginPage }) => {
    test.skip(!users.lockedOutUser.username || !users.lockedOutUser.password, 'Locked-out user secrets are not configured.');

    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);

    await loginPage.expectError('Epic sadface: Sorry, this user has been locked out.');
  });

  test('invalid credentials show an error @regression', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await loginPage.expectError('Epic sadface: Username and password do not match any user in this service');
  });

  test('missing username is required @regression', async ({ loginPage }) => {
    await loginPage.login(undefined, users.standardUser.password);

    await loginPage.expectError('Epic sadface: Username is required');
  });

  test('missing password is required @regression', async ({ loginPage }) => {
    await loginPage.login(users.standardUser.username, undefined);

    await loginPage.expectError('Epic sadface: Password is required');
  });

  test('login error can be dismissed @regression', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await loginPage.expectError('Epic sadface: Username and password do not match any user in this service');

    await loginPage.clearError();
  });

  test('logout returns user to login page @smoke @regression', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();

    await inventoryPage.logout();

    await expect(loginPage.page).toHaveURL('/');
    await loginPage.expectLoaded();
  });

  test('authenticated pages redirect to login after logout @regression', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();

    await page.goto('/inventory.html');

    await loginPage.expectError("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  });
});
