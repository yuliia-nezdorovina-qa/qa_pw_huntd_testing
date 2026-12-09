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
    await this.step(`Assert user is Signed In`, async () => {
      await expect(this.userMenu.root).toBeVisible();
      await expect(this.guestActions.root).toBeHidden();
    });
  }

  async assertSignedOut() {
    await this.step(`Assert user is Signed Out`, async () => {
      await expect(this.userMenu.root).toBeHidden();
      await expect(this.guestActions.root).toBeVisible();
    });
  }

  async assertVisible() {
    await this.step("Assert header is visible", async () => {
      await super.assertVisible();
      await expect(this.logoLink).toBeVisible();
    });
  }
}
