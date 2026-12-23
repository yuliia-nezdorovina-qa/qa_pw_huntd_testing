import { test } from "../../../_fixtures/fixtures";
import { expect } from "@playwright/test";
import { REMOTE_SALARIES_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of REMOTE_SALARIES_LINKS) {
  test(`TC-FOOT-005: Open "${name} Remote Web3 Salaries" page from the footer`, async ({
    page,
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.clickLink(`${name} Remote Web3 Salaries`);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}
