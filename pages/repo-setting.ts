import {test , expect, Page, Locator} from '@playwright/test'
import { repoPage } from './repo-page'
import { commonPOMs } from './commonPOMs'
import { loginPage } from './loginPage'


export class settingPage{
    readonly page:Page
    readonly reponame:string
    readonly changeVisiblityButton:Locator
    readonly confirmChangeVisibilityButton:Locator
    readonly totpVerificationTextbox :Locator
    readonly visibilityLable : Locator
    readonly settingMenu:Locator
    readonly renameTextBox : Locator
    readonly renamebutton:Locator
    readonly inputSearchBox:Locator
    readonly branchNameEditButton:Locator
    readonly branchRenameTextBox:Locator
    readonly renameBranchButton:Locator


        constructor(page:Page , reponame:string){
            this.page = page
            this.reponame = reponame
            this.changeVisiblityButton=this.page.getByRole('button', { name: 'Change visibility' })
            this.confirmChangeVisibilityButton = 
            this.totpVerificationTextbox = this.page.getByRole('textbox', { name: 'Enter the verification code' })
            this.visibilityLable = this.page.locator('[data-testid="repo-visibility-label"]')
            this.settingMenu=this.page.getByRole('link',{name:"Settings"})
            this.renameTextBox = this.page.getByRole('textbox', { name: 'Repository name' })
            this.renamebutton = page.getByRole('button', { name: 'Rename' }).first()
            this.inputSearchBox=this.page.getByPlaceholder("Find a repository…")
            this.branchNameEditButton = this.page.locator('#dialog-show-dialog-05b1372f-4f3c-43bc-97f9-f6dcc7d5f110')
            this.branchRenameTextBox = this.page.getByRole('textbox', { name: /Rename      default      to:/i })
            this.renameBranchButton = this.page.getByRole('button',{name:"Rename branch"})

        }
        async navigateToSettingPage(){
            await this.page.goto(`https://github.com/ogtester85-ai/${this.reponame}/settings`)
        }

        async changeVisibility(reponame:string ,currentvisibility:"public"|"private", updatevisibility:"public"|"private"){
            await this.navigateToSettingPage();
            await expect(this.page.getByText(`This repository is currently ${currentvisibility}.`)).toBeVisible();
            const loginObj = new loginPage(this.page);
            await this.changeVisiblityButton.click();
            await this.page.getByRole('menuitem', { name: `Change to ${updatevisibility}` }).click();
            await this.page.getByRole('button', { name: `I want to make this repository ${updatevisibility}` }).click();
            await this.page.getByRole('button', { name: 'I have read and understand these effects' }).click();  
            await this.page.getByRole('button', { name: 'Make this repository private' }).click();
             if(await this.totpVerificationTextbox.isVisible()){
            const code = await loginObj.getTOTPCode();
            await loginObj.enterTOTPCodeAndSubmit(code);

             } 
            await expect(this.page.getByText(`This repository is currently ${updatevisibility}.`)).toBeVisible();
            
        }
        async changeRepoName(name:string , updatedname:string){
            const commonFunction = new commonPOMs(this.page);

            await this.navigateToSettingPage();   
            await this.renameTextBox.fill(updatedname);
            await this.renamebutton.click();
            await this.renamebutton.click();

            await expect(this.page.getByRole('link', { name: updatedname }).first()).toBeVisible()
            await expect(this.page.getByRole('link', { name: updatedname }).last()).toBeVisible()
            await expect(this.page).toHaveURL(`https://github.com/ogtester85-ai/${updatedname}`)

     }
     async updateDefaultBranchName(oldBranchName:string,newBranchName:string){
        await this.navigateToSettingPage();
        await this.branchNameEditButton.click();
        await this.branchRenameTextBox.fill(newBranchName);
        await this.renameBranchButton.click();
        await this.renameBranchButton.click();
        await expect(this.page.getByText(`Branch ${oldBranchName} will be renamed to ${newBranchName} shortly.`,{exact:true})).toBeVisible();

     }
  async toggleCheckboxandvalidate(reponame:string,status:'checked'|'unchecked',checkboxname:string , link:string){
         const commonFunction = new commonPOMs(this.page);
            await this.navigateToSettingPage()
            const repoPath = new URL(this.page.url()).pathname.replace(/\/settings\/?$/, '');
            const featurePath = link === 'Issues' ? 'issues' : link === 'Wiki' ? 'wiki' : undefined;
            const featureLink = featurePath
                ? this.page.locator(`a[href="${repoPath}/${featurePath}"]`)
                : this.page.getByRole('link', { name: link, exact: true });
           
            if(status=='checked'){
           await expect(this.page.getByRole('checkbox', { name: checkboxname }).first()).toBeChecked();
           await expect(featureLink).toBeVisible();
           await commonFunction.toggleCheckbox(status ,checkboxname)
           await this.page.reload();
           await expect(this.page.getByRole('checkbox', { name: checkboxname }).first()).not.toBeChecked();
           await expect(featureLink).toBeHidden();
            }else{
                await expect(this.page.getByRole('checkbox', { name: checkboxname }).first()).not.toBeChecked();
                await expect(featureLink).toBeHidden();
                await commonFunction.toggleCheckbox(status ,checkboxname)
                await this.page.reload();
                await expect(this.page.getByRole('checkbox', { name: checkboxname }).first()).toBeChecked();
                await expect(featureLink).toBeVisible();
            }

     }

    
}