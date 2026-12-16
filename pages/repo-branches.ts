import { expect, type Page, type Locator } from "@playwright/test";
import { commonPOMs } from "./commonPOMs";

type changeBranch = {
  rootBranch: string;
  anotherBranch: string;
};

export class branchsCreation {
  readonly page: Page;
  readonly createCodespaceText: Locator;
  readonly createCodespaceHeading: Locator;
  readonly createCodespaceButton: Locator;
  readonly buttons: Locator;
  readonly newBranchNameTextbox: Locator;
  readonly branchTableCells: Locator;
  readonly createNewBranchButton: Locator;
  readonly branchRecord:Locator

  constructor(page: Page) {
    this.page = page;
    this.createCodespaceText = page.getByText("Create a codespace", {
      exact: true,
    });
    this.createCodespaceHeading = page.getByRole("heading", {
      name: "Create codespace",
    });
    this.createCodespaceButton = page.getByRole("button", {
      name: "Create new codespace",
    });
    this.buttons = page.getByRole("button");
    this.newBranchNameTextbox = page.getByRole("textbox", {
      name: "New branch name",
    });
    this.branchTableCells = page.locator("td");
    this.createNewBranchButton = page.getByRole("button", {
      name: "Create new branch",
    });
    this.branchRecord = page.locator("tbody tr[role='row']");
  }
  async navigateBranchList(reponame: string) {
    await this.page.goto(
      `https://github.com/ogtester85-ai/${reponame}/branches`,
    );
  }
  async createCodeBase(reponame: string) {
    await this.createCodespaceText.click();
    await expect(this.createCodespaceHeading).toBeVisible();
    await this.createCodespaceButton.click();
  }
  async createNewBranch(newBranch: string, changeBranch?: changeBranch) {
    const commFun = new commonPOMs(this.page);

    await this.buttons.filter({ hasText: "New branch" }).click();
    await this.newBranchNameTextbox.fill(newBranch);
    if (changeBranch) {
      await this.buttons
        .filter({ hasText: `${changeBranch.rootBranch} branch` })
        .click();
      await commFun.dropdownMenuWithSearch(
        `${changeBranch.rootBranch} branch`,
        changeBranch.anotherBranch,
        "Find a branch....",
      );
    }
    await this.createNewBranchButton.click();
    await expect(
      this.branchTableCells.filter({ hasText: newBranch }).first(),
    ).toBeVisible();
  }
  async deleteBranch(reponame:string,branchName:string){
    const commFun = new commonPOMs(this.page)
    await this.navigateBranchList(reponame);
    await commFun.searchFunction(branchName , "Search","textbox")
    await this.page.waitForTimeout(50000);
    const branchRecord = this.page.locator("tbody[role='rowgroup']")
    // await expect(branchRecord.locator('td')).toHaveText(branchName)
    await branchRecord.locator('[data-telemetry-action="repo.branches.delete"]').click();
    await this.page.reload();
    await expect(this.page.getByRole('heading', { name: 'No branches' })).toBeVisible();
    await expect(this.page.getByText('No branches match the search', { exact: true })).toBeVisible();
    
  }
}
