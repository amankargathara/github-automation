import {test,expect} from '@playwright/test'
import {repoPage} from '../../pages/repo-page'
import { loginPage } from '../../pages/loginPage'

const name = 'repo-'+Math.floor(Math.random()*1000)

test.afterAll("deleteRepo",async({browser})=>{
    test.setTimeout(60000)
     const context = await browser.newContext({
        storageState: ".auth/user.json"
    });
    const page = await context.newPage();

    const repo1 = new repoPage(page,name);
    const totpcode = new loginPage(page);
    await repo1.DeleteRepo();
    await repo1.ValidateDeleteConfirmDialog();
    

    // const code = await totpcode.getTOTPCode();

    // await totpcode.enterTOTPCodeAndSubmit(code);
    // await page.getByRole('button', { name: 'Verify' }).click();
    // await expect(page.getByText(`Your repository "${process.env.GITHUB_USERNAME}/${name}" was successfully deleted.`)).toBeVisible();


})

test('create a new repository',async({page})=>{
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





