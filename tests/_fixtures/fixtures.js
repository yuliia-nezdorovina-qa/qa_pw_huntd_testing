import { mergeTests } from "@playwright/test";
import { test as genericTest } from "./fixturesGeneric";
import { test as jobsTest } from "./fixturesJobs";
import { test as candidatesTest } from "./fixturesCandidates";
import { test as authTest } from "./fixturesAuth";
import { test as homeTest } from "./fixturesHome";

export const test = mergeTests(
  genericTest,
  jobsTest,
  candidatesTest,
  authTest,
  homeTest,
);
export { expect } from "@playwright/test";
