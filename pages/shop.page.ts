import { expect, type Page } from '@playwright/test';

export class ShopPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page).toHaveURL(/angularpractice\/shop/);
    await expect(this.page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
  }

  async addProductToCart(productName: string) {
    const productCard = this.page.locator('app-card').filter({ hasText: productName });
    await expect(productCard).toHaveCount(1);
    await productCard.getByRole('button', { name: 'Add' }).click();
  }

  async openCart(expectedCount: number) {
    const cartLink = this.page.locator('a.nav-link').filter({ hasText: 'Checkout' }).first();
    await expect(cartLink).toContainText(String(expectedCount));
    await cartLink.click();
  }
}
