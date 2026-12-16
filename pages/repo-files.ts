import { expect, type Locator, type Page } from "@playwright/test";
import { commonPOMs } from "./commonPOMs";

export class AddFile {
	readonly page: Page;
	readonly fileNameTextbox: Locator;
	readonly commitMessageTextbox: Locator;
	readonly textboxes: Locator;
	readonly branchTableCells: Locator;
	readonly contentEditableTextbox: Locator;
	readonly commitChangesButton: Locator;
	readonly confirmCommitButton: Locator;
	readonly editFileButton: Locator;
	readonly moreFileActionsButton: Locator;
	readonly menuItems: Locator;
	readonly fileLinks: Locator;

	constructor(page: Page) {
		this.page = page;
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
		this.editFileButton = page.locator('[data-testid="edit-button"]');
		this.moreFileActionsButton = page.getByTestId(
			"more-file-actions-button-nav-menu-wide",
		);
		this.menuItems = page.getByRole("menuitem");
		this.fileLinks = page.getByRole("link");
	}

	async createFile(fileContent: string, addFileName: string) {
		const commonPOM = new commonPOMs(this.page);
		await commonPOM.dropdownMenu1("Add file", "Create new file");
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

	async editFileAndContent(updateFilename: string, updateContent: string) {
		await this.editFileButton.click();
		await this.fileNameTextbox.fill(updateFilename);
		await this.contentEditableTextbox.fill(updateContent);
	}

	async deleteFile(filename: string, deleteCommitMessage: string) {
		await this.moreFileActionsButton.click();
		await this.menuItems.filter({ hasText: "Delete file" }).click();
		await this.addCommit(deleteCommitMessage);
		await expect(
			this.branchTableCells.filter({ hasText: filename }).last(),
		).not.toBeVisible();
	}
	async createAndDownloadFile(fileName:string , downloadPath:string){
 
		
	}

	


}
