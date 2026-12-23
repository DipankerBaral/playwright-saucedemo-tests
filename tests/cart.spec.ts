import { test } from '../fixtures';

test('add 2 items to the cart', async ({ loginPage,inventoryPage,cartPage }) => {

  await inventoryPage.goto();
  await inventoryPage.expectLoaded();
  await inventoryPage.addItem('sauce-labs-backpack');
  await inventoryPage.addItem('sauce-labs-bike-light');
  await inventoryPage.expectCartCount(2);
  await inventoryPage.openCart();
  await cartPage.expectItemCount(2);
  await cartPage.checkout();

});