const { expect } = require('@playwright/test');
const { test } = require('./support/test-fixtures');
const { products } = require('../test-data/products');
const { users } = require('../test-data/users');

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();
  });

  test('inventory displays all available products @smoke @regression', async ({ inventoryPage }) => {
    await expect(inventoryPage.productNames).toHaveText([
      products.backpack.name,
      products.bikeLight.name,
      products.boltTShirt.name,
      products.fleeceJacket.name,
      products.onesie.name,
      products.testAllTheThingsTShirt.name
    ]);
  });

  test('sorts products by name ascending and descending @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');
    const ascendingNames = await inventoryPage.getProductNames();
    expect(ascendingNames).toEqual([...ascendingNames].sort());

    await inventoryPage.sortBy('za');
    const descendingNames = await inventoryPage.getProductNames();
    expect(descendingNames).toEqual([...descendingNames].sort().reverse());
  });

  test('sorts products by price low-to-high and high-to-low @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const ascendingPrices = await inventoryPage.getProductPrices();
    expect(ascendingPrices).toEqual([...ascendingPrices].sort((a, b) => a - b));

    await inventoryPage.sortBy('hilo');
    const descendingPrices = await inventoryPage.getProductPrices();
    expect(descendingPrices).toEqual([...descendingPrices].sort((a, b) => b - a));
  });

  test('adds and removes products from inventory page @regression', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.expectCartCount(1);

    await inventoryPage.addProductToCart(products.bikeLight.name);
    await inventoryPage.expectCartCount(2);

    await inventoryPage.removeProductFromCart(products.backpack.name);
    await inventoryPage.expectCartCount(1);
  });

  test('product detail page supports add, remove, and back navigation @regression', async ({
    inventoryPage,
    productDetailsPage
  }) => {
    await inventoryPage.openProductDetails(products.backpack.name);
    await productDetailsPage.expectLoaded(products.backpack.name);

    await productDetailsPage.addToCart();
    await productDetailsPage.expectCartCount(1);

    await productDetailsPage.removeFromCart();
    await productDetailsPage.expectCartCount(0);

    await productDetailsPage.backToProducts();
    await inventoryPage.expectLoaded();
  });

  test('reset app state clears cart contents @regression', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.addProductToCart(products.bikeLight.name);
    await inventoryPage.expectCartCount(2);

    await inventoryPage.resetAppState();

    await inventoryPage.expectCartCount(0);
    await inventoryPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(0);
  });
});
