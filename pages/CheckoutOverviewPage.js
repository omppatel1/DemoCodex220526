const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutOverviewPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.checkoutItems = page.locator('[data-test="inventory-item"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async expectItemCount(count) {
    await expect(this.checkoutItems).toHaveCount(count);
  }

  async expectItemVisible(productName) {
    await expect(this.checkoutItems.filter({ hasText: productName })).toBeVisible();
  }

  async expectTotalsFor(itemPrices) {
    const itemTotal = itemPrices.reduce((sum, price) => sum + price, 0);
    const tax = Number((itemTotal * 0.08).toFixed(2));
    const total = Number((itemTotal + tax).toFixed(2));

    await expect(this.itemTotal).toHaveText(`Item total: $${itemTotal.toFixed(2)}`);
    await expect(this.tax).toHaveText(`Tax: $${tax.toFixed(2)}`);
    await expect(this.total).toHaveText(`Total: $${total.toFixed(2)}`);
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { CheckoutOverviewPage };
