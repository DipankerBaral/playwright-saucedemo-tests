import { Page, Locator, expect} from '@playwright/test';

export class InventoryPage{
    readonly page: Page;
    readonly title: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page:Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.cartLink = page.getByTestId('shopping-cart-link');
    }

    async expectLoaded(){
        await expect(this.title).toHaveText('Products');
    }

    async addItem(item:string){
        await this.page.getByTestId(`add-to-cart-${item}`).click();
    }

    async expectCartCount(count:number){
        await expect(this.cartBadge).toHaveText(String(count));
    }

    async openCart(){
        await this.cartLink.click();
    }

    async goto(){
        await this.page.goto('/inventory.html');
    }
}