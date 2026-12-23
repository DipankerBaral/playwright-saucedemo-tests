import {test, expect} from '@playwright/test';

test.describe('Login',() => {
    //Runs before every test in this block: open the login page
    test.beforeEach(async({page}) => {
        await page.goto('/')
    });

    test('valid user can login', async({page}) => {
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click()

        //check we land on the inventory page
        await expect(page).toHaveURL(/inventory/);
        await expect(page.getByText('Products')).toBeVisible()
    });

    test('locked out user sees an error',async({page}) => {
        await page.getByTestId('username').fill('locked_out_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click()

        await expect(page.getByTestId('error')).toContainText('locked out');
        //Still on the login page
        await expect(page).not.toHaveURL(/invetory/);
        });

    test('wrong password shows an error', async({page}) => {
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('wrong_password');
        await page.getByTestId('login-button').click();

        await expect(page.getByTestId('error')).toContainText('do not match');
        await expect(page).not.toHaveURL(/invetory/)

    });
    
    test('empty username should show an error', async({page}) => {
        await page.getByTestId('username').fill('');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();

        await expect(page.getByTestId('error')).toContainText('Username is required');
        await expect(page).not.toHaveURL(/inventory/)
    })
})

