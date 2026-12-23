import { test,expect} from '../fixtures';

test.use({ storageState: { cookies: [], origins: [] } });

test('valid user can login through valid password', async({page, loginPage}) => {
    await loginPage.goto();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('locked out user sees an error', async({page, loginPage}) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user','secret_sauce');
    await loginPage.expectError('locked out');
    await expect(page).not.toHaveURL(/inventory/);
})