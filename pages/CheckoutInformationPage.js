const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutInformationPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*checkout-step-one\.html/);
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async fillInformation({ firstName, lastName, postalCode }) {
    if (firstName !== undefined) {
      await this.firstNameInput.fill(firstName);
    }

    if (lastName !== undefined) {
      await this.lastNameInput.fill(lastName);
    }

    if (postalCode !== undefined) {
      await this.postalCodeInput.fill(postalCode);
    }
  }

  async continue() {
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async expectError(message) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(message);
  }
}

module.exports = { CheckoutInformationPage };
