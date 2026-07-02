import {test} from '@playwright/test'
import { PageManager } from '../page-objects/pageManager'

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
})

test('navigate to form page', async({page})=>{
    const pm = new PageManager(page)
    await pm.navigateTo().formLayoutsPage()
    await pm.navigateTo().datepickerPage()
    await pm.navigateTo().smartTablePage()
    await pm.navigateTo().toastrPage()
    await pm.navigateTo().tooltipPage()
})

test('parameterized methods', async({page})=>{
    const pm = new PageManager(page)
    await pm.navigateTo().formLayoutsPage()
    await pm.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption('test@test.com', 'Welcome1', 'Option 1')
    await pm.onFormLayoutsPage().submitInLineFormWithNameEmailAndCheckbox('John Smith','John@test.com',false)
    //await page.screenshot({path:'screenshots/formsLayoutsPage.png'})
    await page.locator('nb-card', {hasText:"Inline form"}).screenshot({path:'screenshots/inlineForm.png'})

    await pm.navigateTo().datepickerPage()
    await pm.onDatePickerPage().selectCommonDatePickerFromToday(5)
    await pm.onDatePickerPage().selectDatepickerWithRangeFromToday(6, 150)

})