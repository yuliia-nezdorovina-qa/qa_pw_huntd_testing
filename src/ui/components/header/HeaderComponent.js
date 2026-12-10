import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";
import { HeaderNavComponent } from "./HeaderNavComponent";
import { UserMenuComponent } from "./UserMenuComponent";
import { GuestActionsComponent } from "./GuestActionsComponent";

export class HeaderComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.locator("header"), userId);
    this.logoLink = this.root.locator('a[href="/"]');

    this.nav = this.addChild(
      new HeaderNavComponent(
        page,
        this.root.locator('nav[class*="HeaderNav_nav"]'),
        userId,
      ),
    );

    this.guestActions = new GuestActionsComponent(
      page,
      this.root.locator('[class*="HeaderAuthButtons_authButtonsContainer"]'),
      userId,
    );

    this.userMenu = new UserMenuComponent(
      page,
      this.root.locator('[class*="HeaderUserBlock_userBlockWrapper"]'),
      userId,
    );
  }

  async clickLogo() {
    await this.step(`Click "Logo"`, async () => {
      await this.logoLink.click();
    });
  }

  async assertSignedIn() {
    await this.step("Assert user is Signed In", async () => {
      await expect(this.userMenu.root, "Profile menu is visible").toBeVisible();
      await expect(
        this.guestActions.root,
        "Sign In and Sign up buttons are hidden",
      ).toBeHidden();
    });
  }

  async assertSignedOut() {
    await this.step("Assert user is Signed Out", async () => {
      await expect(this.userMenu.root, "Profile menu is hidden").toBeHidden();
      await expect(
        this.guestActions.root,
        "Sign In and Sign up buttons are visible",
      ).toBeVisible();
    });
  }

  async assertOwnElementsVisible() {
    await expect(this.logoLink, "Huntd logo is visible").toBeVisible();
  }
}
