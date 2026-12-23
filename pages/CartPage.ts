import {Page, Locator, expect} from '@playwright/test'

export class CartPage{
    readonly page: Page;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.cartItems = page.getByTestId('inventory-item');
        this.checkoutButton = page.getByTestId('checkout');
    }

    async expectItemCount(count:number){
        await expect(this.cartItems).toHaveCount(count);
    }

    async checkout(){
        await this.checkoutButton.click();
    }
}