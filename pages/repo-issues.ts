import {test,expect, type Locator , type Page} from '@playwright/test'
import { commonPOMs } from './commonPOMs'

export class issuesPOMs{
  readonly page:Page
  readonly newIssuesButton:Locator
  readonly titleInbox:Locator
  readonly descriptionInbox:Locator
  readonly createButtonIssues:Locator
  readonly cancleButton:Locator
  readonly issuesHading:Locator
  readonly issuesDescription:Locator

constructor(page:Page , reponame:string){
 this.page=page
 this.newIssuesButton = page.getByRole('link', { name: 'New issue' })
 this.titleInbox = page.getByRole('textbox', { name: 'Add a title' })
 this.descriptionInbox = page.getByRole('textbox', { name: 'Markdown value' })
 this.createButtonIssues = page.getByRole('button', { name: 'Create( control⌃ enter⏎)' })
 this.cancleButton = page.getByRole('button', { name: 'Cancel' })
 this.issuesHading = page.getByRole('heading',{name:"issues1"})
 this.issuesDescription = page.getByText('this issues is created for automation testign purpose', { exact: true })

 



}
async navigateToIssues(reponame:string){
    await this.page.goto(`https://github.com/ogtester85-ai/${reponame}/issues`);
}

async createIssues(issuesTitle:string,issuesDescription:string){
 await this.newIssuesButton.click();
 await this.titleInbox.fill(issuesTitle)
 await this.descriptionInbox.fill(issuesDescription)
 await this.createButtonIssues.click()
 await expect(this.issuesHading).toBeVisible();
 await expect(this.issuesDescription).toBeVisible();

}

async selectStatus(){
    
}
 


}