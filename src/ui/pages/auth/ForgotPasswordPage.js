import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { InputField } from "../../components/form/InputField";

export class ForgotPasswordPage extends BasePage {
  _url = "/forgot-password";
  _title = "Forgot password";

  constructor(page, userId = 0) {
    super(page, userId);
    this.emailField = new InputField(
      page,
      this.page.locator("form"),
      "Email",
      userId,
    );
  }

  get description() {
    return this.page.getByText(
      /Enter the email address associated with your account/,
    );
  }

  get sendCodeButton() {
    return this.page.getByRole("button", { name: "Send code", exact: true });
  }

  get signInLink() {
    return this.page
      .locator("form")
      .getByRole("link", { name: "Sign In", exact: true });
  }

  async assertDescriptionVisible() {
    await this.step("Assert description text is visible", async () => {
      await expect(this.description).toBeVisible();
    });
  }

  async assertElementsVisible() {
    await this.step("Assert Forgot password elements are visible", async () => {
      await expect(this.emailField.input).toBeVisible();
      await expect(this.sendCodeButton).toBeVisible();
      await expect(this.signInLink).toBeVisible();
    });
  }

  async clickSignInLink() {
    await this.step('Click "Sign In" link', async () => {
      await this.signInLink.click();
    });
  }
}
