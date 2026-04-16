import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async expectProductInCart(productName: string) {
    const checkoutRow = this.page.locator('tr').filter({ hasText: productName });
    await expect(checkoutRow).toHaveCount(1);
    await expect(checkoutRow).toContainText(productName);
  }

  async expectReadyToCheckout() {
    await expect(this.page.getByRole('button', { name: 'Checkout' })).toBeVisible();
  }
}
