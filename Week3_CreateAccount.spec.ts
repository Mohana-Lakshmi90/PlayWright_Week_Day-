import {test,expect} from '@playwright/test'

test('CSS locator learning',async({page}) =>
{

    //Launch URL and Title Validation
    await page.goto('https://leaftaps.com/opentaps/control/main')
    await expect(page).toHaveURL("https://leaftaps.com/opentaps/control/main")
    await expect(page).toHaveTitle(/Automation Platform/)

    //Enter the Username and field value validation
    const username=page.getByRole('textbox',{name:'Username'})
    await username.fill('Demosalesmanager')
    await expect(username).toHaveValue('Demosalesmanager',{timeout:10000})

     //enter the password and field value validation
     const password=page.getByRole('textbox',{name:'Password'})
     await password.fill('crmsfa')
    await expect(password).toHaveValue('crmsfa')

   //login button and field  validation
    const loginButton=page.getByRole('button',{name:'Login'})
    await expect(loginButton).toBeEnabled()
    await loginButton.click()


    //click on CRMSFA link and field validation
    const crmsfaLink=page.getByRole('link',{name:'CRM/SFA'})
    await expect(crmsfaLink).toBeVisible()
    await crmsfaLink.click()

    //open account module
   const accountsPage= page.getByRole('link',{name:'Accounts'})
   await expect(accountsPage).toBeVisible()
   await accountsPage.click()

    
//select option to create an new account
const createAcc=page.getByRole('link',{name:'Create Account'})
await expect(createAcc).toBeVisible()
await createAcc.click()

//enter account name as Testleaf Digital Solutions
const accName=page.locator('#accountName')
await accName.fill('Mona_Laskhmi_Nivi Testleaf Digital Solutions')
await expect(accName).toHaveValue('Mona_Laskhmi_Nivi Testleaf Digital Solutions')

//Enter Account Number as TLACC20261101


//Enter Site name as Chennai Office
const siteName=page.locator('#officeSiteName')
await siteName.fill('Chennai Office')
await expect(siteName).toHaveValue('Chennai Office')


//select Industry as Computer Software
const industry=page.locator("//select[@name='industryEnumId']")
await industry.selectOption({label:'Computer Software'})

// Checks the label of the selected option
await expect(industry.locator('option:checked')).toHaveText('Computer Software');



//Select Ownership as Private
const ownership=page.locator("//select[@name='ownershipEnumId']")
await ownership.selectOption({label:'Sole Proprietorship'})
await expect(ownership.locator('option:checked')).toHaveText('Sole Proprietorship')


//Enter phone as 04440012345
const phoneNum=page.locator("#primaryPhoneNumber")
await phoneNum.fill('04440012345')
await expect(phoneNum).toHaveValue('04440012345')


//Enter Website as https://www.testleaf.com
const website=page.locator("#primaryWebUrl")
await website.fill('https://www.testleaf.com')
await expect(website).toHaveValue('https://www.testleaf.com')

//Enter Billing City,State and Country
const city=page.locator('#generalCity')
await city.fill('Chennai')
await expect(city).toHaveValue('Chennai')


const country=page.locator('#generalCountryGeoId')
await country.isVisible()
await country.selectOption({label:'India'})
await expect(country.locator('option:checked')).toHaveText('India')


const state=page.locator('#generalStateProvinceGeoId')
await state.selectOption({label:'Alaska'})
await expect(state.locator('option:checked')).toHaveText('Alaska')


//Enter the Description and validate field value
const description=page.locator('[name="description"]')
await description.fill("Creating an new account for Mohana")
await expect(description).toHaveValue('Creating an new account for Mohana')

//save/Create the account
const createAccButton=page.locator('.smallSubmit')
await expect(createAccButton).toBeEnabled()
await createAccButton.click()


//Verify the newly created account details
const createdAccName=await page.locator("//span[contains(text(),'Mona')]")
await expect(createdAccName).toBeVisible()
const createAcctNameValue=await createdAccName.textContent()
console.log(createAcctNameValue)
await expect(createdAccName).toHaveText(/Mona/)

//Verify the newly created account details
const createdAccIndustry=await page.locator("//span[contains(text(),'Computer Software')]")
const IndustryValue=await createdAccIndustry.textContent()
console.log(IndustryValue)
//await expect(createdAccIndustry).toHaveValue(IndustryValue)

}
)