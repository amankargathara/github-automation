import {test,expect} from '@playwright/test'
import { commonPOMs } from '../../pages/commonPOMs'
import { issuesPOMs } from '../../pages/repo-issues'
const reponame = 'Automation-project-1'


test('create issue' , async({page})=>{
const issuePOM = new issuesPOMs(page , reponame)
await issuePOM.navigateToIssues(reponame);
await issuePOM.

})