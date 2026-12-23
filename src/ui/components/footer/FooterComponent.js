import { BaseComponent } from "../BaseComponent";

export class FooterComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.locator("footer"), userId);
  }

  get viewTop100Button() {
    return this.root.getByRole("link", { name: "View top 100" });
  }

  companyLink(slug) {
    return this.root.locator(`a[href="/jobs/company/${slug}"]`);
  }

  async clickViewTop100() {
    await this.step('Click "View top 100" button', async () => {
      await this.viewTop100Button.click();
    });
  }

  async clickCompany(slug) {
    await this.step(`Click "${slug}" company`, async () => {
      await this.companyLink(slug).click();
    });
  }
}
