import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class UserMenuComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
    this.profileButton = this.root.getByRole("button", {
      name: "Profile",
      exact: true,
    });
    this.profileStatus = this.root.locator(
      '[class*="ProfileLinkModule_profileStatus"]',
    );
  }

  async clickProfile() {
    await this.step(`Click "Profile" button`, async () => {
      await this.profileButton.click();
    });
  }

  async assertStatus(status) {
    await this.step(`Assert profile status is ${status}`, async () => {
      await expect(this.profileStatus).toHaveText(status);
    });
  }
}
