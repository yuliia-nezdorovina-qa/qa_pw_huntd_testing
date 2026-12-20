import { BaseAuthPage } from "./BaseAuthPage";

export class SignInPage extends BaseAuthPage {
  _url = "/sign-in";
  _title = "Welcome Back!";
  _submitText = "Sign In";

  get signUpLink() {
    return this.page
      .getByText(/have an account/i)
      .locator("..")
      .getByRole("link", { name: "Sign up", exact: true });
  }

  get forgotPasswordLink() {
    return this.page.getByRole("link", { name: "Forgot password" });
  }

  async clickSignUpLink() {
    await this.step('Click "Sign up" link', async () => {
      await this.signUpLink.click();
    });
  }

  async clickForgotPasswordLink() {
    await this.step('Click "Forgot password" link', async () => {
      await this.forgotPasswordLink.click();
    });
  }
}
