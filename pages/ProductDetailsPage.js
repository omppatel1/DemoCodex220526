const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProductDetailsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' });
    this.removeButton = page.locator('button').filter({ hasText: 'Remove' });
  }

  async expectLoaded(productName) {
    await expect(this.page).toHaveURL(/.*inventory-item\.html\?id=\d+/);
    await expect(this.backToProductsButton).toBeVisible();
    await expect(this.productName).toHaveText(productName);
    await expect(this.productDescription).toBeVisible();
    await expect(this.productPrice).toBeVisible();
  }

  async addToCart() {
    await this.addToCartButton.click();
    await expect(this.removeButton).toBeVisible();
  }

  async removeFromCart() {
    await this.removeButton.click();
    await expect(this.addToCartButton).toBeVisible();
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }
}

module.exports = { ProductDetailsPage };
