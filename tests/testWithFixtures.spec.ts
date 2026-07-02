import {test} from '../test-options'
import { PageManager } from '../page-objects/pageManager'


test('parameterized methods', async({pageManager})=>{
    await pageManager.onFormLayoutsPage().submitUsingTheGridFormWithCredentialsAndSelectOption('test@test.com', 'Welcome1', 'Option 1')
    await pageManager.onFormLayoutsPage().submitInLineFormWithNameEmailAndCheckbox('John Smith','John@test.com',false)

})