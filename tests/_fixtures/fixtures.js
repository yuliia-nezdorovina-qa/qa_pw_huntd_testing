import { mergeTests } from "@playwright/test";
import { test as genericTest } from "./fixturesGeneric";
import { test as jobsTest } from "./fixturesJobs";

export const test = mergeTests(genericTest, jobsTest);
export { expect } from "@playwright/test";
