const { test } = require('./support/test-fixtures');
const { customer } = require('../test-data/checkout');
const { products } = require('../test-data/products');
const { users } = require('../test-data/users');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.expectLoaded();
  });

  test('completes checkout for multiple products and returns home @smoke @regression', async ({
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    checkoutCompletePage
  }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.addProductToCart(products.bikeLight.name);
    await inventoryPage.goToCart();

    await cartPage.expectLoaded();
    await cartPage.checkout();

    await checkoutInformationPage.expectLoaded();
    await checkoutInformationPage.fillInformation(customer);
    await checkoutInformationPage.continue();

    await checkoutOverviewPage.expectLoaded();
    await checkoutOverviewPage.expectItemCount(2);
    await checkoutOverviewPage.expectItemVisible(products.backpack.name);
    await checkoutOverviewPage.expectItemVisible(products.bikeLight.name);
    await checkoutOverviewPage.expectTotalsFor([products.backpack.price, products.bikeLight.price]);
    await checkoutOverviewPage.finish();

    await checkoutCompletePage.expectLoaded();
    await checkoutCompletePage.expectCartCount(0);
    await checkoutCompletePage.backHome();
    await inventoryPage.expectLoaded();
  });

  test('checkout requires first name @regression', async ({ inventoryPage, cartPage, checkoutInformationPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutInformationPage.expectLoaded();

    await checkoutInformationPage.fillInformation({
      lastName: customer.lastName,
      postalCode: customer.postalCode
    });
    await checkoutInformationPage.continue();

    await checkoutInformationPage.expectError('Error: First Name is required');
  });

  test('checkout requires last name @regression', async ({ inventoryPage, cartPage, checkoutInformationPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutInformationPage.expectLoaded();

    await checkoutInformationPage.fillInformation({
      firstName: customer.firstName,
      postalCode: customer.postalCode
    });
    await checkoutInformationPage.continue();

    await checkoutInformationPage.expectError('Error: Last Name is required');
  });

  test('checkout requires postal code @regression', async ({ inventoryPage, cartPage, checkoutInformationPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutInformationPage.expectLoaded();

    await checkoutInformationPage.fillInformation({
      firstName: customer.firstName,
      lastName: customer.lastName
    });
    await checkoutInformationPage.continue();

    await checkoutInformationPage.expectError('Error: Postal Code is required');
  });

  test('cancel from information page returns to cart @regression', async ({ inventoryPage, cartPage, checkoutInformationPage }) => {
    await inventoryPage.addProductToCart(products.onesie.name);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutInformationPage.expectLoaded();

    await checkoutInformationPage.cancel();

    await cartPage.expectLoaded();
    await cartPage.expectItemVisible(products.onesie.name);
  });

  test('cancel from overview page returns to inventory @regression', async ({
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage
  }) => {
    await inventoryPage.addProductToCart(products.onesie.name);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation(customer);
    await checkoutInformationPage.continue();
    await checkoutOverviewPage.expectLoaded();

    await checkoutOverviewPage.cancel();

    await inventoryPage.expectLoaded();
    await inventoryPage.expectCartCount(1);
  });
});
