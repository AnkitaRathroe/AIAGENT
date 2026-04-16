import { test } from '@playwright/test';
import { CheckoutPage } from '../../pages/checkout.page';
import { LoginPage } from '../../pages/login.page';
import { ShopPage } from '../../pages/shop.page';

test('user can add iphone X to cart and see it during checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const shopPage = new ShopPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.signIn('rahulshettyacademy', 'Learning@830$3mK2');

  await shopPage.expectLoaded();
  await shopPage.addProductToCart('iphone X');
  await shopPage.openCart(1);

  await checkoutPage.expectProductInCart('iphone X');
  await checkoutPage.expectReadyToCheckout();
});
