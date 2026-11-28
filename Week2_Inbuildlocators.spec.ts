//1. Create a Playwright TypeScript test and open the selected web application. 
// 2. Inspect the application's DOM using Developer Tools. 
// 3. Identify different elements such as buttons, links, text, textboxes, checkboxes, radio buttons, labels, images, and elements having title or data-testid attributes. 
// 4. Use the appropriate Playwright built-in locator for each identified element. 
// 5. Perform simple interactions wherever applicable, such as click, fill, check, uncheck, or selectOption. 
// 6. Use at least one example for each of the following built-in locators: getByRole(), getByText(), getByLabel(), getByPlaceholder(), getByAltText(), getByTitle(), and getByTestId(). 
// 7. Do not use assertions for this assignment. 
// 8. Do not use page.waitForTimeout(). 
// 9. Avoid XPath and CSS selectors when a suitable built-in locator is available. 



import {test} from 'playwright/test'

test('Inbuildlocator',async({page})=>
{
// launch URL
  await page.goto("https://www.w3schools.com/playwright/practice/login.html")

  //enter UserName & Password to login
  await  page.getByPlaceholder('Enter your username').fill('student')
  await  page.getByLabel('Password').fill('w3schools')
  await page.getByRole('button',{name:'Log in'}).click()

  //Navigated to the welcome page to go shopping
  await page.getByText('My account',{exact:true}).isVisible()
  await page.getByTestId('welcome').isVisible()
  await page.getByRole('link',{name:'Go to the shop'}).click()

  //Search the product and add to Cart
  await page.getByRole('textbox',{name:'Search products'}).fill('Wireless Mouse')
  await page.getByRole('button',{name:'Add to cart'}).click()


  // Image and title validation of sales force login page
  await page.goto('https://login.salesforce.com/')
  await page.getByAltText('Salesforce Homepage').isVisible()
  await page.getByTitle('Log In with Email | Salesforce').isVisible()
  await page.getByText('Remember Me',{exact:true}).uncheck()
  await page.getByText('Remember Me',{exact:true}).check()


 // radio,checkbox,dropdown validation
  await page.goto('https://testautomationpractice.blogspot.com/')
  await page.getByRole('radio',{name:'Male',exact:true}).check()
  await page.getByRole('checkbox',{name:'Monday'}).check()
  await page.getByRole('checkbox',{name:'Sunday'}).uncheck()
 // await page.getByRole('combobox').selectOption({value:'japan'})
 // await page.getByRole('combobox').selectOption({label:'Japan'})
  await page.getByRole('combobox').selectOption({index:6})

})
