import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  _url = "/";

  async assertOpened() {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      await expect(this.page).toHaveURL(/^https?:\/\/[^/]+\/?(\?.*)?$/);
    });
  }
}
