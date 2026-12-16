import { expect, type Page, type Locator } from "@playwright/test";
import path from "node:path";

export class commonPOMs {
  readonly page: Page;
  readonly pageRoot: Locator;
  readonly visibilityOptionMenu: Locator;
  readonly listItems: Locator;
  readonly checkboxByName: (checkBoxName: string) => Locator;
  readonly dropdownSearchPanel: Locator;
  readonly addFileButton: Locator;
  readonly uploadFilesMenuItem: Locator;
  readonly uploadFileInput: Locator;
  readonly commitChangesButton: Locator;
  readonly emptyUploadValidation: Locator;
  readonly uploadedFileLink: (fileName: string) => Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageRoot = page.locator("body");
    this.visibilityOptionMenu = page.locator(
      ".prc-ActionMenu-ActionMenuContainer-Om1Qz",
    );
    this.listItems = this.pageRoot.locator("li");
    this.checkboxByName = (checkBoxName: string): Locator =>
      this.pageRoot.getByRole("checkbox", { name: checkBoxName });
    this.dropdownSearchPanel = page.locator(
      ".prc-SelectPanel-Wrapper-OD-e6",
    );
    this.addFileButton = this.pageRoot.getByRole("button", {
      name: "Add file",
    });
    this.uploadFilesMenuItem = this.pageRoot.getByRole("menuitem", {
      name: "Upload files",
    });
    this.uploadFileInput = page.locator('input[type="file"]');
    this.commitChangesButton = this.pageRoot.getByRole("button", {
      name: /Commit changes/i,
    });
    this.emptyUploadValidation = this.pageRoot.getByText(
      "Add some files to include in this commit.",
      { exact: true },
    );
    this.uploadedFileLink = (fileName: string): Locator =>
      this.pageRoot.getByRole("link", {
        name: `${fileName}, (File)`,
      });
  }

  async dropdownMenu1(
    dropdownName: string,
    optionName: string,
  ): Promise<void> {
    const dropdownButton: Locator = this.pageRoot.getByRole("button", {
      name: dropdownName,
    });
    await dropdownButton.click();
    await this.listItems
      .filter({ hasText: optionName })
      .first()
      .click();
  }

  async dropdownMenuWithSearch(
    dropdownName: string,
    optionName: string,
    searchPlaceholder: string,
  ): Promise<void> {
    const dropdownButton: Locator = this.pageRoot.getByRole("button", {
      name: dropdownName,
    });
    await dropdownButton.click();
    await this.dropdownSearchPanel
      .getByPlaceholder(searchPlaceholder)
      .fill(optionName);
    await this.listItems
      .filter({ hasText: optionName })
      .first()
      .click();
  }
  async searchFunction(
    searchingWord: string,
    placeholdeText: string,
    role: "combobox" | "searchbox" | "textbox" = "searchbox",
  ): Promise<void> {
    const searchInput: Locator = this.pageRoot.getByRole(role, {
      name: placeholdeText,
    });
    await searchInput.fill(searchingWord);
  }

  async toggleCheckbox(
    status: "checked" | "unchecked",
    checkBoxName: string,
  ): Promise<void> {
    const checkbox: Locator = this.checkboxByName(checkBoxName).first();
    if (status == "checked") {
      await checkbox.uncheck();
    } else {
      await checkbox.check();
    }
  }

  


  async uploadFile(fileNames: string | string[] | null): Promise<void> {
    await this.addFileButton.click();
    await this.uploadFilesMenuItem.click();
    if (fileNames === null) {
      await this.commitChangesButton.click();
      await expect(this.emptyUploadValidation).toBeVisible();
      return;
    }

    const names = Array.isArray(fileNames) ? fileNames : [fileNames];
    const filePaths = names.map((fileName) =>
      path.resolve(__dirname, "..", "data-files", fileName),
    );
    await this.uploadFileInput.setInputFiles(filePaths);

    await Promise.all(
      names.map((fileName) => {
        const uploadedFileText: Locator = this.pageRoot.getByText(fileName, {
          exact: true,
        });
        return expect(uploadedFileText).toBeVisible();
      }),
    );
    await this.page.waitForTimeout(5000);
    await this.commitChangesButton.click();

    await Promise.all(
      names.map((fileName) =>
        expect(this.uploadedFileLink(fileName)).toBeVisible({ timeout: 30_000 }),
      ),
    );
  }

}
