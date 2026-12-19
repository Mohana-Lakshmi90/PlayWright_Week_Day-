//create Lead 

import {test,expect} from 'playwright/test'

test('CSS locator learning',async({page}) =>
{

    await page.goto('https://leaftaps.com/opentaps/control/main')

    //Login with Xpath 
    await page.locator("//input[@id='username']").fill("Demosalesmanager")
    await page.locator("//input[@id='password']").fill("crmsfa")
    await page.locator("//input[@class='decorativeSubmit']").click()

    //Navigate to Lead 
    await page.locator("//a[contains(text(),'CRM/SFA')]").click()
    await page.locator("//a[text()='Leads']").click()
    
    //Open Find Lead
    await page.locator("//a[text()='Create Lead']").click()

    //fill the mandatory fields
    await page.locator("//input[@id='createLeadForm_companyName']").fill('cognizant')
    await page.locator("//input[@id='createLeadForm_firstName']").fill('Mohana')
    await page.locator("//input[@id='createLeadForm_lastName']").fill('Lakshmi')
   
    //Create an Lead 
    const createLead=page.locator("//input[@value='Create Lead']")
    await expect(createLead).toBeVisible()
    await createLead.click()
    

}
)