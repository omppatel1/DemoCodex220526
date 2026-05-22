const { test } = require('./support/test-fixtures');
const { products } = require('../test-data/products');
const { users } = require('../test-data/users');

test.describe('Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();
  });

  test('cart shows selected products and can remove them @regression', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.addProductToCart(products.bikeLight.name);

    await inventoryPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(2);
    await cartPage.expectItemVisible(products.backpack.name);
    await cartPage.expectItemVisible(products.bikeLight.name);

    await cartPage.removeItem(products.bikeLight.name);

    await cartPage.expectItemCount(1);
    await cartPage.expectItemNotVisible(products.bikeLight.name);
    await cartPage.expectCartCount(1);
  });

  test('continue shopping returns to inventory with cart preserved @regression', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.onesie.name);
    await inventoryPage.goToCart();
    await cartPage.expectLoaded();

    await cartPage.continueShopping();

    await inventoryPage.expectLoaded();
    await inventoryPage.expectCartCount(1);
  });

  test('checkout can start from an empty cart @regression', async ({ inventoryPage, cartPage, checkoutInformationPage }) => {
    await inventoryPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(0);

    await cartPage.checkout();

    await checkoutInformationPage.expectLoaded();
  });
});
