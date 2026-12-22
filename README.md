# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_huntd_testing/blob/main/TaskDescription.md).

# Repository Overview

This repository contains a test automation framework for the [Huntd](https://huntd.tech/) application testing.

# How to use this project

## Installation steps

To install the project follow the next steps:

1. Install Node.js.
2. Run the installation command in the project root.:

```bash
npm ci
```

3. Run the browsers installation in the project root.

```bash
npx playwright install
```

4. Install Allure commandline tool (Allure requires Java 8 or higher).

```bash
npm install -g allure-commandline
```

## How to run the tests

Run all tests (headless Chromium). The old `allure-results` folder is cleaned automatically before the run:

```bash
npm test
```

Other ways to run:

```bash
npm run test:ui        # Playwright UI mode
npm run test:headed    # with a visible browser
npm run test:debug     # step-by-step debugging
```

Run one test file or one folder (the argument is a part of the file path):

```bash
npx playwright test signInWithEmptyFields
npx playwright test tests/authentication/signUp
```

Run one test by its title:

```bash
npx playwright test -g "TC-AUTH-016"
```

The tests use `https://huntd.tech` by default. To test another environment, create a `.env` file in the project root (it is not committed):

```
BASE_URL=https://your-environment.example.com
```

## How to generate report

The tests write raw Allure results to the `allure-results` folder. After a test run:

1. Generate the HTML report:

```bash
npm run allure:generate
```

2. Open it in the browser:

```bash
npm run allure:open
```

The report is created in the `allure-report` folder. Run `npm test` again before generating a new report, so that the report shows only the latest run.
