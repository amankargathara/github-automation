import {test,expect, type Page , type Locator} from '@playwright/test'
import { commonPOMs } from './commonPOMs'
import { repoPage } from './repo-page';
type changeBranch = {
  rootBranch: string;
  anotherBranch: string;
};

export class branchsCreation{
    readonly page:Page
    readonly

constructor(page:Page){
    this.page = page
     
}
async navigateBranchList(reponame:string){
    await this.page.goto(`https://github.com/ogtester85-ai/${reponame}/branches`)
}
async createCodeBase(reponame:string){
 const repo1 = new commonPOMs(this.page);
//  await repo1.searchFunction(reponame , "Find a repository...")
//  await expect(this.page.locator('li').filter({ hasText: reponame }).first()).toBeVisible();
//  await this.page.getByRole('link',{name:reponame}).click();
 await this.page.getByText('Create a codespace', { exact: true }).click();
 await expect(this.page.getByRole('heading', { name: 'Create codespace' })).toBeVisible()
 await this.page.getByRole('button', { name: 'Create new codespace' }).click();
}
async createNewBranch(newBranch:string,changeBranch?:changeBranch){
    const commFun = new commonPOMs(this.page)
    
    await this.page.getByRole('button',{name:"New branch"}).click()
    await this.page.getByRole('textbox', { name: 'New branch name' }).fill(newBranch);
    if(changeBranch){
     await this.page.getByRole('button', { name: `${changeBranch.rootBranch} branch` }).click();
     await commFun.dropdownMenuWithSearch(`${changeBranch.rootBranch} branch`,changeBranch.anotherBranch ,"Find a branch...." )

    }
    await this.page.getByRole('button', { name: 'Create new branch' }).click()
    await expect(this.page.locator('td').filter({ hasText: `${newBranch}` }).first()).toBeVisible();
}
async createFile(reponame:string , fileContent:string , addFileName:string){
const commFun = new commonPOMs(this.page)
await commFun.dropdownMenu1('Add file','Create new file');
await this.page.getByRole('textbox', { name: 'File name' }).fill(addFileName)
await this.page.locator('[contenteditable="true"][role="textbox"]').fill(fileContent)
}


async addCommit(commitMessage:string){
await this.page.getByRole('button', { name: 'Commit changes...' }).click();
await this.page.getByRole('textbox', { name: 'Commit message' }).fill(commitMessage);
await this.page.getByRole('button', { name: 'Commit changes', exact: true }).click();
}
async validateNewlyAddedFile(filename:string,fileContent:string){
await expect(this.page.locator('td').filter({ hasText: `${filename}` }).last()).toBeVisible();
await this.page.getByRole('link', { name: `${filename}, (File)` }).last().click();
await expect(this.page.getByRole('textbox')).toHaveText(`${fileContent}`)
}
async editFileAndContent(updatefilename:string , updateContent:string , reponame:string , oldfilename:string){
    await this.page.locator('[data-testid="edit-button"]').click();
    await this.page.getByRole('textbox', { name: 'File name' }).fill(updatefilename);
    await this.page.locator('[contenteditable="true"][role="textbox"]').fill(updateContent)
    
    }

    async deleteFile(Filename:string ,deleteCommitMessage:string){
      await this.page.getByTestId('more-file-actions-button-nav-menu-wide').click();
      await this.page.getByRole('menuitem', { name: 'Delete file' }).click();
      await this.addCommit(deleteCommitMessage)
      await expect(this.page.locator('td').filter({ hasText: `${Filename}` }).last()).not.toBeVisible();



    }


}