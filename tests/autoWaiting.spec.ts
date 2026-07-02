import {expect, test} from '@playwright/test'

test.describe.configure({mode:'parallel'}) //Parallel exec at spec level

test.beforeEach(async ({page}, testInfo)=>{
    //await page.goto('http://uitestingplayground.com/ajax')
    await page.goto(process.env.URL)
    await page.getByText('Button Triggering AJAX Request').click()
    testInfo.setTimeout(testInfo.timeout + 2000)
})

test('auto waiting', async({page})=>{
    const successButton = page.locator('.bg-success')

    // //await successButton.click()

    // //const text = await successButton.textContent()
    // await successButton.waitFor({state:"attached"})
    // const text = await successButton.allTextContents()

    await expect(successButton).toHaveText('Data loaded with AJAX get request.',{timeout:20000})
})

test('alternative waits', async({page})=>{
    const successButton = page.locator('.bg-success')

    await page.waitForLoadState('networkidle')

    const text = await successButton.allTextContents()

    await expect(successButton).toHaveText('Data loaded with AJAX get request.')

})

test('timeouts', async({page})=>{
    //test.setTimeout(10000)
    //test.slow()
    const successButton = page.locator('.bg-success')
    await successButton.click({timeout:14000})
})