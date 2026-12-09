import { test as base } from "@playwright/test";
import * as allure from "allure-js-commons";
import { parseTestTreeHierarchy } from "../../src/common/helpers/allureHelpers";
import { Logger } from "../../src/common/logger/Logger";
import { JobsPage } from "../../src/ui/pages/JobsPage";

export const test = base.extend({
  jobsPage: async ({ page }, use) => {
    const jobsPage = new JobsPage(page);
    await use(jobsPage);
  },

  logger: async ({}, use) => {
    await use(new Logger("info"));
  },

  addAllureTestHierarchy: [
    async ({ logger }, use, testInfo) => {
      const [parentSuite, suite, subSuite] = parseTestTreeHierarchy(
        testInfo.file,
        logger,
      );

      await allure.parentSuite(parentSuite);
      await allure.suite(suite);
      if (subSuite) {
        await allure.subSuite(subSuite);
      }

      await use();
    },
    { scope: "test", auto: true },
  ],
});

export { expect } from "@playwright/test";
