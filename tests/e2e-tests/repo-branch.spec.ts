import {test,expect} from '@playwright/test'
import { branchsCreation } from "../../pages/branches";
import { commonPOMs } from '../../pages/commonPOMs';
import { APIpage } from '../../api/repo-apis';
import { repoPage} from '../../pages/repo-page';
const name= 'repo-'+Math.floor(Math.random()*1000)
const branchName = 'Branch-'+Math.floor(Math.random()*1000)
const fileContent = "automation test file"
const filename= 'test-file-'+Math.floor(Math.random()*1000)
const commitMessage = "add automation file"
const updatedFileName = 'updated-test-file-'+Math.floor(Math.random()*1000)
const updateFileContext = "updated automation test file"



test.beforeAll(async({request})=>{
   const apiPage = new APIpage()
   await apiPage.creatRepoUsingAPI(name);
})
test.afterAll(async({request})=>{
    const apiPage = new APIpage()
    await apiPage.deleteAPIs(name);
})
test.describe.serial('',async()=>{
test('create branch',async({page})=>{
 const createBranch = new branchsCreation(page)
 const repo1 = new repoPage(page , name)
 const commFun = new commonPOMs(page)
 await createBranch.navigateBranchList(name);
 await createBranch.createCodeBase(name)
 await createBranch.navigateBranchList(name);
 await createBranch.createNewBranch(branchName)
})

test('add file & commit it in branch' ,async({page})=>{
  const branchPage = new branchsCreation(page)
  const repoPage1 = new repoPage(page,name);
  const comFun = new commonPOMs(page)
//   await branchPage.navigateBranchList(name);
 await page.goto(`https://github.com/ogtester85-ai/${name}`)
 await branchPage.createFile(name ,fileContent ,filename)
  await branchPage.addCommit(commitMessage);
  await branchPage.validateNewlyAddedFile(filename ,fileContent);
})
 test('update file name & content',async({page})=>{
    const comFun = new commonPOMs(page)
    const brachcreation1=new branchsCreation(page)
    await page.goto(`https://github.com/ogtester85-ai/${name}`)
    await page.getByRole("combobox", { name: 'Go to file' }).fill(filename)
    await expect(page.getByRole('option', { name: `File ${filename} Go to file` })).toBeVisible();   await page.getByRole('option', { name: filename }).click()
    await brachcreation1.editFileAndContent(updatedFileName,updateFileContext,name,filename);
    await brachcreation1.addCommit("file content edited");
    await expect(page.locator('#file-name-id-wide')).toHaveText(updatedFileName)
await expect(page.getByText(`${updateFileContext}`, { exact: true }).first()).toBeVisible();
 })

 test("deleteFile",async({page})=>{
    const comFun = new commonPOMs(page)
    const brachcreation1=new branchsCreation(page)
    await page.goto(`https://github.com/ogtester85-ai/${name}`)
    await page.getByRole("combobox", { name: "Go to file"}).fill(updatedFileName)
    await expect(page.getByRole('option', { name: `File ${updatedFileName} Go to file` })).toBeVisible();
    await page.getByRole('option', { name: updatedFileName }).click()
    await brachcreation1.deleteFile(updatedFileName , "deleted file"); 
 })

})