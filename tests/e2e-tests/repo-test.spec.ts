import {test,expect} from '@playwright/test'
import {repoPage} from '../../pages/repo-page'
import { loginPage } from '../../pages/loginPage'
import { commonPOMs } from '../../pages/commonPOMs'
import { settingPage } from '../../pages/repo-setting'
import { APIpage } from '../../api/repo-apis'

const name = 'repo-'+Math.floor(Math.random()*1000)


test.afterEach("deleteRepo",async({})=>{
    // test.setTimeout(60000)
    //  const context = await browser.newContext({
    //     storageState: ".auth/user.json"
    // });

    const repo1 = new APIpage();
    await repo1.deleteAPIs(name);  
    

    // const code = await totpcode.getTOTPCode();

    // await totpcode.enterTOTPCodeAndSubmit(code);
    // await page.getByRole('button', { name: 'Verify' }).click();
    // await expect(page.getByText(`Your repository "${process.env.GITHUB_USERNAME}/${name}" was successfully deleted.`)).toBeVisible();

})

test('positive - create a new repository',async({page})=>{
    test.setTimeout(60000)

    const visibility="Public"

    const repo1 = new repoPage(page,name);
    await repo1.navigate();
    await repo1.createRepoGeneral(name)
    await repo1.createRepoVisibilty('Public');  
    await repo1.createRepoReadme('on');
    await repo1.createGitIgnore('Node');
    await repo1.createLicense('MIT License');
    await repo1.chooseHashAlgorithm('SHA-256');
    await repo1.clickCreateRepoButton();
    await page.waitForTimeout(5000);
    await repo1.navigate();
    await repo1.validateCreatedRepo(name,visibility);
    
})
test('negative - create a dublicate repository',async({page})=>{
   
  const apiPOMs = new APIpage();
  await apiPOMs.creatRepoUsingAPI(name);
   const repo1 = new repoPage(page,name);
   await repo1.navigate();
    await page.getByRole('link',{name:'New'}).last().click();
    await page.getByRole('textbox',{name:'Repository name'}).fill(name); 
    await page.waitForTimeout(40000)
    await expect(page.getByText(`${name} already exists in this account`, { exact: true })).toBeVisible();

})




// test.describe.serial('update created repository test',()=>{
//     const upadated_name = 'repo-'+Math.floor(Math.random()*1000)

// test.beforeAll(async({request})=>{
    
    
//         const createRepoApi = new APIpage();
//         await createRepoApi.creatRepoUsingAPI(name);

    
    
// })
// test.afterAll(async({request})=>{
//         const createRepoApi = new APIpage();
//         await createRepoApi.deleteAPIs(upadated_name);

// })

// test('update the repo name',async({page})=>{

//     const repo1 = new repoPage(page,name)
//     await repo1.changeRepoName(name ,upadated_name);
// })

// test('update the visibility',async({page})=>{
//     const settingPage1 = new settingPage(page,name)
//     await settingPage1.navigateToSettingPage();
//     await settingPage1.changeVisibility(name , "public","private")
// })

// // test('Change WIKIS',async({page})=>{
// // const repo1 = new repoPage(page,name)
// // await repo1.toggleCheckboxandvalidate(name , "checked","Wikis")
// // })
// // test('toggle issues',async({page})=>{
// //   const repo1 = new repoPage(page,name)
// //   await repo1.toggleCheckboxandvalidate(name , "checked","Issues")
// // })
// // test('toggle projects',async({page})=>{
// //       const repo1 = new repoPage(page,name)
// //       await repo1.toggleCheckboxandvalidate(name , "checked","Projects")
// // })
// // test('toggle pullrequest',async({page})=>{
// //       const repo1 = new repoPage(page,name)
// //       await repo1.toggleCheckboxandvalidate(name , "checked","Pull requests")
// // })


// })





