import {test,expect , type Page , type Locator} from '@playwright/test'
import * as OTPAuth from 'otpauth';

export class loginPage{
    readonly page: Page
    readonly usernameField:Locator
    readonly passwordField:Locator
    readonly loginButton:Locator
    readonly totpField:Locator
    readonly deshboard:Locator


    constructor(page:Page){
        this.page = page;
        this.usernameField=page.getByRole('textbox',{name:'Username or email address'})
        this.passwordField=page.getByRole('textbox',{name:'Password'})
        this.loginButton = page.getByRole('button',{name:'Sign in'});
        this.totpField = page.getByRole('textbox', { name: 'Enter the verification code' })
        this.deshboard = page.getByRole('link',{name:'Dashboard'});


    }
    async login():Promise<void>{
        await this.usernameField.fill(process.env.GITHUB_USERNAME as string)
        await this.passwordField.fill(process.env.GITHUB_PASSWORD as string)
        await this.loginButton.first().click();
    }

    async getTOTPCode():Promise<string>{
    const totp = new OTPAuth.TOTP({
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(process.env.AUTH_KEY as string),
    
  });
 return totp.generate();
    }

    async enterTOTPCodeAndSubmit(code: string):Promise<void>{
        await this.totpField.fill(code);
        await this.page.getByRole('button', { name: 'Verify' }).click();

    }
    async validateLogin():Promise<void>{
       await expect(this.deshboard).toBeVisible();
       
    }


}