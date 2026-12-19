

// TASK FLOW
// Step Activity
// 1 Open the LeafGround Select Components page.
// 2 Inspect the Country dropdown in the DOM.
// 3 Identify the dropdown element using XPath.
// 4 Click the dropdown using the XPath locator.
// 5 Inspect the options displayed in the DOM.
// 6 Identify the India option using XPath.
// 7 Click the India option using XPath.



import {test} from 'playwright/test';


test('Handling Non-Select Dropdowns using xpath', async ({page}) =>{

    // Launch URL
    await page.goto('https://leafground.com/select.xhtml')

    //(select tag)Locate "Select tool" dropdown component ; select desired tool value
    await page.locator("//select[@class='ui-selectonemenu']").selectOption({label:'Playwright'})

    //((label tag))Locate to country dropdown component and  click  ; locate and click desired country value 
    await page.locator ("//label[text()='Select Country']").click()
    await page.locator("//li[text()='India']").click()
    

    //(label tag) locate select city dropdown component and click ; locate and click desired city value
     await page.locator("//label[text()='Select City']").click()
     await page.locator("//li[text()='Bengaluru']").click()


     //(input tag) locate select course dropdown component and click ; locate and click 
     await page.locator("//span[@class='ui-button-text']").click()
     await page.locator("//li[@data-item-label='Playwright']").click()
      await page.locator("//span[@class='ui-button-text']").click()
      await page.locator("//li[text()='PostMan']").click()


    //(label tag) locate choose language dropdown and click ; locate and click desired language value
    await page.locator("//label[text()='Select Language']").click()
    await page.locator("//li[text()='English']").click()

    //multiselect elements using index 
    await page.locator("//label[text()='Select Values']").click()
    await page.locator("//li[text()='One']").click()
}
)