import { Page, Locator } from '@playwright/test';

export class ProductListPage {
  readonly page: Page;
  readonly firstProductNames: Locator;
  readonly firstProductPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly addSauceLabsBackpackToCartButton: Locator;
  readonly addSauceLabsBikeLightToCartButton: Locator;
  readonly removeSauceLabsBackpackToCartButton: Locator;


  constructor(page: Page) {
    this.page = page;
    this.firstProductNames = page.locator('[data-test="inventory-item-name"]').first();
    this.firstProductPrices = page.locator('[data-test="inventory-item-price"]').first();
    
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');

    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');

    this.addSauceLabsBackpackToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.addSauceLabsBikeLightToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');

    this.removeSauceLabsBackpackToCartButton = page.locator('[data-test="remove-sauce-labs-backpack"]');

  }

  async getFirstProductName() {
    return await this.firstProductNames.innerText();
  }

  async getFirstProductPrices() {
    return await this.firstProductPrices.innerText();
  }

  async clickGoToDetailFirstProduct() {
    await this.firstProductNames.click();
  }

  async clickSortZA() {
    await this.sortDropdown.selectOption('za');
  }

  async clickAddSauceLabsBackpackToCart() {
    await this.addSauceLabsBackpackToCartButton.click();
  }

  async clickAddSauceLabsBikeLightToCart() {
    await this.addSauceLabsBikeLightToCartButton.click();
  }

}