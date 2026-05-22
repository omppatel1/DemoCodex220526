const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.productSort = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryList).toBeVisible();
    await expect(this.inventoryItems).toHaveCount(6);
    await expect(this.shoppingCartLink).toBeVisible();
  }

  async sortBy(optionValue) {
    await this.productSort.selectOption(optionValue);
  }

  async getProductNames() {
    return this.productNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '')));
  }

  productAddButton(productName) {
    return this.inventoryItems
      .filter({ hasText: productName })
      .locator('button')
      .filter({ hasText: 'Add to cart' });
  }

  productRemoveButton(productName) {
    return this.inventoryItems
      .filter({ hasText: productName })
      .locator('button')
      .filter({ hasText: 'Remove' });
  }

  productLink(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  async addProductToCart(productName) {
    await this.productAddButton(productName).click();
    await expect(this.productRemoveButton(productName)).toBeVisible();
  }

  async removeProductFromCart(productName) {
    await this.productRemoveButton(productName).click();
    await expect(this.productAddButton(productName)).toBeVisible();
  }

  async openProductDetails(productName) {
    await this.productLink(productName).click();
  }
}

module.exports = { InventoryPage };
