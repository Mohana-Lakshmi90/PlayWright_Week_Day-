import {test} from 'playwright/test'

test('CSS locator learning',async({page}) =>
{

    await page.goto('https://leaftaps.com/opentaps/control/main')

   // #ID     CSSSelector
   // .class  CSSSelector
   // [AttributeName='AttributeValue']
   await page.locator('#username').fill('Demosalesmanager')
   await page.locator("[name='PASSWORD']").fill('crmsfa')
   await page.locator('.decorativeSubmit').click()
})

