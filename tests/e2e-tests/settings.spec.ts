import {expect ,test} from '@playwright/test'
import { settingPage } from '../../pages/repo-setting'
import { APIpage } from '../../api/repo-apis'
import { request } from 'node:http'
import { repoPage } from '../../pages/repo-page'
const name= 'repo-'+Math.floor(Math.random()*1000)
const updatedname= 'updaterepo-'+Math.floor(Math.random()*1000)


test.beforeAll(async({request})=>{
   const apiPage = new APIpage()
   await apiPage.creatRepoUsingAPI(name);
})
test.afterAll(async({request})=>{
    const apiPage = new APIpage()
    await apiPage.deleteAPIs(name);
})
test('update the repo name',async({page})=>{

    const repo1 = new settingPage(page,name)
    await repo1.changeRepoName(name ,updatedname);
})
test('update visibility',async({page})=>{
    const repo1 = new settingPage(page,name)
    await repo1.changeVisibility(updatedname , "public","private");
})
test('update branch name',async({page})=>{
    const repo1 = new settingPage(page,name)
    await repo1.updateDefaultBranchName("main","default1");
})
test('toggle wikiks',async({page})=>{
    const repo1 = new settingPage(page,name)
    await repo1.toggleCheckboxandvalidate(name,"checked","Wikis","Wiki")
})
test('toggle issues',async({page})=>{
    const repo1 = new settingPage(page,name)
    await repo1.toggleCheckboxandvalidate(name,"checked","Issues","Issues")
})

