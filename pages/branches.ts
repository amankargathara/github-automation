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
  readonly fileNameTextbox: Locator;
  readonly commitMessageTextbox: Locator;
  readonly textboxes: Locator;
  readonly branchTableCells: Locator;
  readonly contentEditableTextbox: Locator;
  readonly commitChangesButton: Locator;
  readonly confirmCommitButton: Locator;
  readonly createNewBranchButton: Locator;
  readonly editFileButton: Locator;
  readonly moreFileActionsButton: Locator;
  readonly menuItems: Locator;
  readonly fileLinks: Locator;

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
    this.fileNameTextbox = page.getByRole("textbox", { name: "File name" });
    this.commitMessageTextbox = page.getByRole("textbox", {
      name: "Commit message",
    });
    this.textboxes = page.getByRole("textbox");
    this.branchTableCells = page.locator("td");
    this.contentEditableTextbox = page.locator(
      '[contenteditable="true"][role="textbox"]',
    );
    this.commitChangesButton = page.getByRole("button", {
      name: "Commit changes...",
    });
    this.confirmCommitButton = page.getByRole("button", {
      name: "Commit changes",
      exact: true,
    });
    this.createNewBranchButton = page.getByRole("button", {
      name: "Create new branch",
    });
    this.editFileButton = page.locator('[data-testid="edit-button"]');
    this.moreFileActionsButton = page.getByTestId(
      "more-file-actions-button-nav-menu-wide",
    );
    this.menuItems = page.getByRole("menuitem");
    this.fileLinks = page.getByRole("link");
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
  async createFile(reponame: string, fileContent: string, addFileName: string) {
    const commFun = new commonPOMs(this.page);
    await commFun.dropdownMenu1("Add file", "Create new file");
    await this.fileNameTextbox.fill(addFileName);
    await this.contentEditableTextbox.fill(fileContent);
  }

  async addCommit(commitMessage: string) {
    await this.commitChangesButton.click();
    await this.commitMessageTextbox.fill(commitMessage);
    await this.confirmCommitButton.click();
  }
  async validateNewlyAddedFile(filename: string, fileContent: string) {
    await expect(
      this.branchTableCells.filter({ hasText: filename }).last(),
    ).toBeVisible();
    await this.fileLinks.filter({ hasText: filename }).last().click();
    await expect(this.textboxes).toHaveText(fileContent);
  }
  async editFileAndContent(
    updatefilename: string,
    updateContent: string,
    reponame: string,
    oldfilename: string,
  ) {
    await this.editFileButton.click();
    await this.fileNameTextbox.fill(updatefilename);
    await this.contentEditableTextbox.fill(updateContent);
  }

  async deleteFile(Filename: string, deleteCommitMessage: string) {
    await this.moreFileActionsButton.click();
    await this.menuItems.filter({ hasText: "Delete file" }).click();
    await this.addCommit(deleteCommitMessage);
    await expect(
      this.branchTableCells.filter({ hasText: Filename }).last(),
    ).not.toBeVisible();
  }
}
