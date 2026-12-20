import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class ForgotPasswordPage extends BasePage {
  _url = "/forgot-password";
  _title = "Forgot password";

  get description() {
    return this.page.getByText(
      /Enter the email address associated with your account/,
    );
  }

  async assertDescriptionVisible() {
    await this.step("Assert description text is visible", async () => {
      await expect(this.description).toBeVisible();
    });
  }
}
