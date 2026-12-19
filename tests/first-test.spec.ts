import {test, expect} from '@playwright/test'
test("Load Home Page", async({page})=>{

    await page.goto('https://qa-cart.com/')
    await expect(page).toHaveTitle("QA TEST AUTOMATION DEMO STORE BY ANURADHA AGARWAL");

})