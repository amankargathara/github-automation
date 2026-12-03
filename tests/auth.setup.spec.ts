import {test,expect , type Page , type Locator} from '@playwright/test'
import { loginPage } from '../pages/loginPage';
import * as fs from 'fs';

const authFile = ".auth/user.json";

test.use({
  storageState: fs.existsSync(authFile) ? authFile : undefined,
});
test('login setup',async({page})=>{
    const loginObj = new loginPage(page);
    await page.goto(process.env.BASE_URL as string)
    if (await page.getByRole('link',{name:'Dashboard'}).isVisible()){
    console.log('Already logged in, skipping login setup');
    return;
    }
    await loginObj.login();
    const totpCode = await loginObj.getTOTPCode();
    await loginObj.enterTOTPCodeAndSubmit(totpCode);

    await loginObj.validateLogin();

    await page.context().storageState({path: authFile})


})