import {test,expect} from '@playwright/test'
import { branchsCreation } from "../../pages/repo-branches";
import { AddFile } from "../../pages/Add-file";
import { commonPOMs } from '../../pages/commonPOMs';
import { APIpage } from '../../api/repo-apis';
import { repoPage} from '../../pages/repo-page';
import path from 'path';
const authState = path.resolve(__dirname, '../../.auth/user.json');
const name= 'repo-'+Math.floor(Math.random()*1000)
const branchName = 'Branch-'+Math.floor(Math.random()*1000)
const fileContent = "automation test file"
const filename= 'test-file-'+Math.floor(Math.random()*1000)
const commitMessage = "add automation file"
const updatedFileName = 'updated-test-file-'+Math.floor(Math.random()*1000)
const updateFileContext = "updated automation test file"



test.beforeAll(async({browser})=>{
 const context = await browser.newContext({ storageState: authState });
 try {
   const page = await context.newPage();
   const apiPage = new APIpage()
   await apiPage.creatRepoUsingAPI(name);

   const createBranch = new branchsCreation(page)
   await createBranch.navigateBranchList(name);
   await createBranch.createCodeBase(name)
   await createBranch.navigateBranchList(name);
   await createBranch.createNewBranch(branchName)
 } finally {
   await context.close();
 }
})
test.afterAll(async({browser})=>{
    const apiPage = new APIpage()
    const context = await browser.newContext({ storageState: authState });
    try {
      const branchPom = new branchsCreation(await context.newPage())
      await branchPom.deleteBranch(name , branchName);
    } finally {
      await context.close();
      await apiPage.deleteAPIs(name);
    }
})
test.describe.serial('',async()=>{

test('add file & commit it in branch' ,async({page})=>{
  const filePage = new AddFile(page)
  const repoPage1 = new repoPage(page,name);
  const comFun = new commonPOMs(page)
//   await branchPage.navigateBranchList(name);
 await page.goto(`https://github.com/ogtester85-ai/${name}`)
 await filePage.createFile(fileContent ,filename)
  await filePage.addCommit(commitMessage);
  await filePage.validateNewlyAddedFile(filename ,fileContent);
})


 test('update file name & content',async({page})=>{
    const comFun = new commonPOMs(page)
    const filePage=new AddFile(page)
    await page.goto(`https://github.com/ogtester85-ai/${name}`)
    await page.getByRole("combobox", { name: 'Go to file' }).fill(filename)
    await expect(page.getByRole('option', { name: `File ${filename} Go to file` })).toBeVisible();   await page.getByRole('option', { name: filename }).click()
    await filePage.editFileAndContent(updatedFileName,updateFileContext);
    await filePage.addCommit("file content edited");
    await expect(page.locator('#file-name-id-wide')).toHaveText(updatedFileName)
await expect(page.getByText(`${updateFileContext}`, { exact: true }).first()).toBeVisible();
 })

 test("deleteFile",async({page})=>{
    const comFun = new commonPOMs(page)
   const filePage=new AddFile(page)
    await page.goto(`https://github.com/ogtester85-ai/${name}`)
    await page.getByRole("combobox", { name: "Go to file"}).fill(updatedFileName)
    await expect(page.getByRole('option', { name: `File ${updatedFileName} Go to file` })).toBeVisible();
    await page.getByRole('option', { name: updatedFileName }).click()
    await filePage.deleteFile(updatedFileName , "deleted file"); 
 })
test('create new file by uploading',async({page})=>{
     const filePage = new AddFile(page)
      const comFun = new commonPOMs(page)
   await page.goto(`https://github.com/ogtester85-ai/${name}`)
   await comFun.uploadFile("form test.xlsx")
   
 })
 
 

})