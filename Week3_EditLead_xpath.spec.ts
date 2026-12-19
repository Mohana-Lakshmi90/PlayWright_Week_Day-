//TEST CASE : EDITLEAD
// TASK FLOW
// Step Activity
// 1 Launch the LeafTaps application.
// 2 Login using the provided credentials.
// 3 Navigate to the Leads section.
// 4 Open the Find Leads page.
// 5 Search for an existing lead using suitable search criteria.
// 6 Open the required lead from the search results.
// 7 Navigate to the Edit Lead page.
// 8 Identify the editable fields using XPath.
// 9 Modify the required lead information.
// 10 Save/submit the updated lead details.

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

    //Navigate to find leads
    await page.locator("//a[text()='Find Leads']").click()


    // grandparent to grandchild
    // Search for an existing lead using suitable search criteria.
    const findLead=page.locator("//div[contains(@class,'x-form-item x-tab-item')][.//label[contains(text(),'First name')]]//input")
    //page.locator("//input[@name='firstName']/ancestor::div[contains(@class,'x-form-item x-tab-item')]")
    await expect(findLead).toBeEditable()
    await findLead.fill("Mohana")
    await page.locator("//button[text()='Find Leads']").click()

    // Open the required lead ID//14806 from the search results.
    const leadId=page.locator("//a[text()='14806']")
    await expect(leadId).toBeVisible()
    await leadId.click()

    //Navigate to the Edit Lead page.
    const editButton=page.locator("//a[text()='Edit']")
    await expect(editButton).toBeEnabled()
    await editButton.click()

    // add the value
    await page.locator("//select[@id='updateLeadForm_industryEnumId']").selectOption({value:'IND_HARDWARE'})
    const updateButton= page.locator("//input[@value='Update']")
    await expect(updateButton).toBeVisible()
    await updateButton.click()

}
)