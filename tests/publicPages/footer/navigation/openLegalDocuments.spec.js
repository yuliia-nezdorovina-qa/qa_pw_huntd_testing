import { test } from "../../../_fixtures/fixtures";
import { expect } from "@playwright/test";
import { LEGAL_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of LEGAL_LINKS) {
  test(`TC-FOOT-007: Open "${name}" PDF document from the footer`, async ({
    page,
    homePage,
  }) => {
    await homePage.open();

    const link = homePage.footer.linkByName(name);
    await expect(link).toHaveAttribute("href", path);
    await expect(link).toHaveAttribute("target", "_blank");

    const response = await page.request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
}
