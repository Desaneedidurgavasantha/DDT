// @ts-check
import { test, expect } from '@playwright/test';
import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';

test('Home', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByText('AutomationExercise');
})
test('SignUp', async ({ page }) => {
     await page.goto('https://automationexercise.com/login'); 
     await page.locator('.fa.fa-lock').click();
     await page.getByPlaceholder('Name').fill('Durga');
     await page.locator('[data-qa="signup-email"]').fill('dedurga12@gmail.com');
     await page.locator('[data-qa="signup-button"]').click();
})
test('Continuo SignUp Page(NEXT)',async ({page})=>{
    await page.goto('https://automationexercise.com/login');
    await expect(page.getByText('Enter Account Information'));
    await page.waitForTimeout(3000);
    const radio=page.locator('#id_gender2');
    await radio.click();
    await page.waitForTimeout(5000);
    await page.locator('#password').fill('Durga@2025');
    await page.locator('#days').selectOption('18');
    await page.locator('#months').selectOption('12');
    await page.locator('#years').selectOption('2002');
    await page.locator('#first_name').fill('Durga');
    await page.locator('#last_name').fill('Vasanta');
    await page.locator('#address1').fill('201');
    await page.locator('#state').fill('Maharastra');
    await page.locator('#city').fill('Hinjawadi');
    await page.locator('#zipcode').fill('411056');
    await page.locator('#mobile_number').fill('9768543218');

  //  await page.locator('.btn.btn-default').click();
  await page.locator('[data-qa="create-account"]').click();

})