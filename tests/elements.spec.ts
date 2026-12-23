import { test, expect } from '@playwright/test'

const BASE = 'https://the-internet.herokuapp.com';

test.describe('Tricky UI elements', () => {
    test('checkboxes can be ticket and unticked', async({page}) => {
        await page.goto(`${BASE}/checkboxes`);

        const boxes = page.getByRole('checkbox');
        const first = boxes.nth(0)
        const second = boxes.nth(1);

        //Starting state
        await expect(first).not.toBeChecked();
        await expect(second).toBeChecked();

        //Change them
        await first.check();
        await second.uncheck();

        await expect(first).toBeChecked();
        await expect(second).not.toBeChecked();
    })

    test('Select and verify the value selection from dropdown', async({page}) =>  {
        await page.goto(`${BASE}/dropdown`);
        
        const dropdown = page.locator('#dropdown');
        
        //select by value
        await dropdown.selectOption('2');
        await expect(dropdown).toHaveValue('2');

        //Select by Visible label
        await dropdown.selectOption({label:'Option 1'});
        await expect(dropdown).toHaveValue('1');


    })

    test('dynamic content appears after loading', async({page}) => {
        await page.goto(`${BASE}/dynamic_loading/2`);

        await page.getByRole('button',{name:'Start'}).click();

        //expect keeps retyring(upto 5 seconds by default) until the text appears
        await expect(page.getByRole('heading',{name:'Hello world!'}))

    })

    test('JS alert can be accpeted',async({page}) => {
        await page.goto(`${BASE}/javascript_alerts`);

        //1. Set up the handler before clicking
        page.once('dialog', async(dialog) => {
            expect(dialog.message()).toBe('I am a JS Alert');
            await dialog.accept()

        })

        //2 Trigger the popup
        await page.getByRole('button',{name:'Click for JS Alert'}).click();

        //3 Check the result on the paage
        await expect(page.locator("#result")).toHaveText('You successfully clicked an alert')
    })

    test('JS alert can be dismissed', async({page}) => {
        await page.goto(`${BASE}/javascript_alerts`);

        page.once('dialog', async(dialog) => {
            expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.dismiss();
        })

        await page.getByRole('button',{name:'Click for JS Confirm'}).click();
        await  expect(page.locator('#result')).toContainText('You clicked: Cancel');
    })
    
    test('JS prompt accepts type text', async({page}) => {
        await page.goto(`${BASE}/javascript_alerts`);

        page.once('dialog', async(dialog) => {
            await dialog.accept('Dipanker'); //types text, then clicks OK
        })

        await page.getByRole('button',{name: 'Click for JS Prompt'}).click();
        await expect(page.locator('#result')).toHaveText('You entered: Dipanker');
    })
    
    test('file can be uploaded', async({page}) => {
        await page.goto(`${BASE}/upload`);

        //Put the file straight into <input type="file">
        await page.locator('#file-upload').setInputFiles('test-data/sample.txt');
        await page.locator('#file-submit').click();

        await expect(page.getByRole('heading',{name:'File Uploaded!'})).toBeVisible();
        await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');

    })
});