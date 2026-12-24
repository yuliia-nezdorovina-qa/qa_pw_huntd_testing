import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class JobCardComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
  }

  get logo() {
    return this.root.locator("img").first();
  }

  get companyName() {
    return this.root.locator("p").first();
  }

  get salary() {
    return this.root.getByText(/\$\s?\d/).first();
  }

  get detailsToggle() {
    return this.root.getByText("Job details", { exact: true });
  }

  get applyButton() {
    return this.root.locator("button", { hasText: /1-click apply/i }).first();
  }

  async assertInfoDisplayed() {
    await this.step(
      "Assert job card contains required information",
      async () => {
        await expect(this.logo).toBeVisible();
        await expect(this.companyName).toHaveText(/\S/);
        await expect(this.salary).toBeVisible();
        await expect(this.detailsToggle).toBeVisible();
        await expect(this.applyButton).toBeVisible();
      },
    );
  }
}
