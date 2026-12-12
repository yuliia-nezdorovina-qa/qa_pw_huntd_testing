import { test as base } from "@playwright/test";
import { SignInPage } from "../../src/ui/pages/auth/SignInPage";
import { SignUpPage } from "../../src/ui/pages/auth/SignUpPage";

export const test = base.extend({
  signInPage: async ({ page }, use) => {
    const signInPage = new SignInPage(page);
    await use(signInPage);
  },

  signUpPage: async ({ page }, use) => {
    const signUpPage = new SignUpPage(page);
    await use(signUpPage);
  },
});
