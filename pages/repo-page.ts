import { test, expect, type Page, type Locator } from "@playwright/test";
import { commonPOMs } from "./commonPOMs";
import { loginPage } from "./loginPage";

type visibility = "Public" | "Private";
type readme = "on" | "off";

export class repoPage {
  readonly page: Page;
  readonly createRepoButton: Locator;
  readonly repoNameInput: Locator;
  readonly repoDescriptionInput: Locator;
  readonly repoVisibility: Locator;
  readonly visibilityOptionMenu: Locator;
  readonly readmeButton: Locator;
  readonly inputSearchBox: Locator;
  readonly validateGitIgnore: Locator;
  readonly validateReadme: Locator;
  readonly validateLincense: Locator;
  readonly validateVisiblityLabel: Locator;
  readonly name: string;
  readonly settingMenu: Locator;
  readonly deleteRepoButton: Locator;
  readonly repoDeleteProceedButton: Locator;
  readonly deleteHeadingText: Locator;
  readonly confirmDeleteText: Locator;
  readonly confirmDeleteButton: Locator;
  readonly deleteProceedButton: Locator;
  readonly totpVerificationTextbox: Locator;
  readonly renameTextBox: Locator;
  readonly renameButton: Locator;
  readonly wikisCheckbox: Locator;
  readonly wikisLink: Locator;

  constructor(page: Page, reponame: string) {
    this.page = page;
    this.name = reponame;
    this.createRepoButton = page.getByRole("link", { name: "New" }).last();
    this.repoNameInput = page.getByRole("textbox", { name: "Repository name" });
    this.repoDescriptionInput = page.getByRole("textbox", {
      name: "Description",
    });
    this.repoVisibility = page.getByText("Public", { exact: true });
    this.visibilityOptionMenu = page.locator(
      ".prc-ActionMenu-ActionMenuContainer-Om1Qz",
    );
    this.readmeButton = page.locator('[aria-labelledby="add-readme"]');
    this.inputSearchBox = this.page.getByPlaceholder("Find a repository…");
    this.validateGitIgnore = this.page
      .locator("td")
      .filter({ hasText: ".gitignore" })
      .last();
    this.validateLincense = this.page
      .locator("td")
      .filter({ hasText: "LICENSE" })
      .last();
    this.validateReadme = this.page
      .locator("td")
      .filter({ hasText: "README.md" })
      .last();
    this.validateVisiblityLabel = this.page.getByTestId(
      "repo-visibility-label",
    );
    this.settingMenu = this.page.getByRole("link", { name: "Settings" });
    this.deleteRepoButton = this.page.getByRole("button", {
      name: "Delete this repository",
    });
    this.repoDeleteProceedButton = this.page.locator(
      '[data-test-selector="repo-delete-proceed-button"]',
    );
    this.deleteHeadingText = this.page.getByRole("heading", {
      name: `Delete ${process.env.GITHUB_USERNAME}/${this.name}`,
    });
    this.confirmDeleteText = this.page.getByText(
      "Unexpected bad things will happen if you don’t read this!",
      { exact: true },
    );
    this.confirmDeleteButton = this.page.getByRole("button", {
      name: "I have read and understand these effects",
    });
    this.deleteProceedButton = this.page.locator("#repo-delete-proceed-button");
    this.totpVerificationTextbox = this.page.getByRole("textbox", {
      name: "Enter the verification code",
    });
    this.renameTextBox = this.page.getByRole("textbox", {
      name: "Repository name",
    });
    this.renameButton = page.getByRole("button", { name: "Rename" }).first();
    this.wikisCheckbox = page.getByRole("checkbox", { name: "Wikis" });
    this.wikisLink = page.getByRole("link", { name: "Wiki" });
  }

  async navigate() {
    await this.page.goto("https://github.com/ogtester85-ai?tab=repositories");
  }
  async createRepoGeneral(name: string) {
    await this.createRepoButton.click();
    await this.repoNameInput.fill(name);
    await this.repoDescriptionInput.fill("this repo is for testing purpose");
  }
  async createRepoVisibilty(visibility: visibility) {
    await this.repoVisibility.click();
    await this.visibilityOptionMenu.getByText(visibility).click();
    await expect(this.repoVisibility).toHaveText(visibility);
  }
  async createRepoReadme(readme: readme) {
    await expect(this.readmeButton).toHaveAttribute("aria-pressed", "false");
    if (readme === "on") {
      await this.readmeButton.click();
    }
    await expect(this.readmeButton).toHaveAttribute(
      "aria-pressed",
      readme === "on" ? "true" : "false",
    );
  }
  async createGitIgnore(gitignore: string) {
    const commonObj = new commonPOMs(this.page);
    await commonObj.dropdownMenuWithSearch(
      "No .gitignore",
      gitignore,
      "Search templates",
    );
  }
  async createLicense(lincense: string) {
    const commonObj = new commonPOMs(this.page);
    await commonObj.dropdownMenuWithSearch(
      "No license",
      lincense,
      "Search licenses",
    );
  }
  async chooseHashAlgorithm(algorithm: string) {
    const commonObj = new commonPOMs(this.page);
    await commonObj.dropdownMenu1("SHA-1", algorithm);
  }
  async clickCreateRepoButton() {
    await this.page.getByRole("button", { name: "Create repository" }).click();
  }
  async validateCreatedRepo(reponame: string, visibility: string) {
    await this.inputSearchBox.fill(reponame);
    await expect(
      this.page.locator("li").filter({ hasText: reponame }).first(),
    ).toBeVisible();
    await this.page.getByRole("link", { name: reponame }).click();
    await expect(
      this.page.locator('[data-testid="repo-name-link"]'),
    ).toContainText(reponame);
    await expect(this.validateVisiblityLabel).toContainText(visibility);
    await expect(this.validateGitIgnore).toBeVisible();
    await expect(this.validateReadme).toBeVisible();
    await expect(this.validateLincense).toBeVisible();
  }

  async DeleteRepo() {
    const commonObj = new commonPOMs(this.page);

    await this.navigate();
    await commonObj.searchFunction(this.name, "Find a repository…");
    await this.page.getByRole("link", { name: this.name }).click();
    await this.settingMenu.click();
    await this.deleteRepoButton.click();
  }
  async ValidateDeleteConfirmDialog() {
    const loginObj = new loginPage(this.page);

    await expect(this.deleteHeadingText).toBeVisible();
    await expect(
      this.page.getByText(`${process.env.GITHUB_USERNAME}/${this.name}`).last(),
    ).toBeVisible();
    await this.repoDeleteProceedButton.click();
    await expect(this.confirmDeleteText).toBeVisible();
    await this.confirmDeleteButton.click();
    await this.page
      .getByRole("textbox", {
        name: `To confirm, type "${process.env.GITHUB_USERNAME}/${this.name}" in the box below`,
      })
      .fill(`${process.env.GITHUB_USERNAME}/${this.name}`);
    await this.deleteProceedButton.click();
    const codeVerificationBox = this.totpVerificationTextbox;
    if (await codeVerificationBox.isVisible()) {
      const code = await loginObj.getTOTPCode();
      await loginObj.enterTOTPCodeAndSubmit(code);
      await expect(
        this.page.getByText(
          `Your repository "${process.env.GITHUB_USERNAME}/${this.name}" was successfully deleted.`,
        ),
      ).toBeVisible();
    }

    await expect(
      this.page.getByText(
        `Your repository "${process.env.GITHUB_USERNAME}/${this.name}" was successfully deleted.`,
      ),
    ).toBeVisible();
  }

  async toggleIssuesCheckbox(
    reponame: string,
    status: "checked" | "unchecked",
  ) {
    const commonFunction = new commonPOMs(this.page);

    await this.navigate();
    await commonFunction.searchFunction(reponame, "Find a repository…");
    await this.page.getByRole("link", { name: reponame }).click();
    await this.settingMenu.click();
  }
}
