import { test, expect, type Page, type Locator } from "@playwright/test";
import path from "node:path";

export class commonPOMs {
  readonly page: Page;
  readonly visibilityOptionMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.visibilityOptionMenu = page.locator(
      ".prc-ActionMenu-ActionMenuContainer-Om1Qz",
    );
  }

  async dropdownMenu1(dropdownName: string, optionName: string) {
    await this.page.getByRole("button", { name: dropdownName }).click();
    await this.page
      .locator("li")
      .filter({ hasText: optionName })
      .first()
      .click();
    const repoVisibilty = this.page.getByText(optionName, { exact: true });
  }
  async dropdownMenuWithSearch(
    dropdownName: string,
    optionName: string,
    searchPlaceholder: string,
  ) {
    await this.page.getByRole("button", { name: dropdownName }).click();
    const dropdownMenu = this.page.locator(".prc-SelectPanel-Wrapper-OD-e6");
    await dropdownMenu.getByPlaceholder(searchPlaceholder).fill(optionName);
    await this.page
      .locator("li")
      .filter({ hasText: optionName })
      .first()
      .click();
  }
  async searchFunction(
    searchingWord: string,
    placeholdeText: string,
    role: "combobox" | "searchbox" | "textbox" = "searchbox",
  ) {
    // await this.page.getByPlaceholder(placeholdeText).fill(searchingWord);
    await this.page
      .getByRole(`${role}`, { name: `${placeholdeText}` })
      .fill(`${searchingWord}`);
    // await expect(
    //   this.page.locator("li").filter({ hasText: searchingWord }).first(),
    // ).toBeVisible();
  }
  async toggleCheckbox(status: "checked" | "unchecked", checkBoxName: string) {
    if (status == "checked") {
      await this.page
        .getByRole("checkbox", { name: checkBoxName })
        .first()
        .uncheck();
    } else {
      await this.page
        .getByRole("checkbox", { name: checkBoxName })
        .first()
        .check();
    }
  }
  async uploadFile(fileName:string){
    await this.page.getByRole('button', { name: 'Add file' }).click()
    await this.page.getByRole('menuitem', { name: 'Upload files' }).click()
    const filedirectory = path.join("C:\Users\asus\OneDrive\ドキュメント\github-automation\github-automation\data-files" , fileName)
    const fileInput = this.page.locator('input[class="js-data-upload-policy-url-csrf"]');
    await fileInput.setInputFiles(filedirectory);
    await expect(this.page.getByText(`${fileName}`, { exact: true })).toBeVisible();
    await this.page.getByRole('button', { name: 'Commit changes' }).click();

  }
}
