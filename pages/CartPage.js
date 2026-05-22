const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*cart\.html/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectItemVisible(productName) {
    await expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
  }

  async expectItemNotVisible(productName) {
    await expect(this.cartItems.filter({ hasText: productName })).toHaveCount(0);
  }

  async expectItemCount(count) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeItem(productName) {
    await this.cartItems.filter({ hasText: productName }).locator('button').filter({ hasText: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
