import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TopCompaniesPage extends BasePage {
  _url = "/web3-companies";
  _title = "Top 100 web3 companies";

  async assertCompanyRowsVisible() {
    await this.step(
      "Assert company rows 10/100 ... 100/100 are visible",
      async () => {
        await expect(this.page.getByText(/join the future/i)).toBeVisible();
        for (let n = 10; n <= 100; n += 10) {
          await expect(
            this.page.getByText(`${n}/100`, { exact: true }),
          ).toBeVisible();
        }
      },
    );
  }
}
