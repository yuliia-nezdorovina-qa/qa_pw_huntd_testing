import { test } from "../../../_fixtures/fixtures";
import { expect } from "@playwright/test";
import { INFO_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of INFO_LINKS) {
  test(`TC-FOOT-008: Open "${name}" page from the footer`, async ({
    page,
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.clickLink(name);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}
