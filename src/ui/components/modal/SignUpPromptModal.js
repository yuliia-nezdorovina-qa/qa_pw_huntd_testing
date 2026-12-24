import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class SignUpPromptModal extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.getByRole("dialog"), userId);
  }

  get closeButton() {
    return this.root.locator("button");
  }

  actionLink(name) {
    return this.root.getByRole("link", { name, exact: true });
  }

  async assertDisplayed({ title, message, action }) {
    await this.step(`Assert "${title}" modal is displayed`, async () => {
      await expect(this.root).toBeVisible();
      await expect(
        this.root.getByRole("heading", { name: title }),
      ).toBeVisible();
      await expect(this.root.getByText(message)).toBeVisible();
      await expect(this.actionLink(action)).toBeVisible();
      await expect(this.closeButton).toBeVisible();
    });
  }

  async assertClosed() {
    await this.step("Assert modal is closed", async () => {
      await expect(this.root).toBeHidden();
    });
  }

  async clickClose() {
    await this.step("Click close icon in the modal", async () => {
      await this.closeButton.click();
    });
  }

  async pressEscape() {
    await this.step("Press Escape key", async () => {
      await this.page.keyboard.press("Escape");
    });
  }

  async clickAction(name) {
    await this.step(`Click "${name}" in the modal`, async () => {
      await this.actionLink(name).click();
    });
  }
}
