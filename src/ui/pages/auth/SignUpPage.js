import { BaseAuthPage } from "./BaseAuthPage";
import { PasswordField } from "../../components/form/PasswordField";

export class SignUpPage extends BaseAuthPage {
  _url = "/sign-up";
  _title = "Welcome aboard!";
  _submitText = "Create account";

  constructor(page, userId = 0) {
    super(page, userId);
    this.repeatPasswordField = new PasswordField(
      page,
      this._fieldRoot("repeatPassword"),
      "Repeat password",
      userId,
    );
  }

  async signUp(user) {
    await this.step("Sign up user", async () => {
      await this.emailField.fill(user.email);
      await this.passwordField.fill(user.password);
      await this.repeatPasswordField.fill(user.password);
      await this.clickSubmit();
    });
  }
}
