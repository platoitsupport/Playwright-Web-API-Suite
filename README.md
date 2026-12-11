# PlatoIT Playwright Web + API Suite

TypeScript automation framework for browser UI, REST API, and end-to-end hybrid checks against the Restful Booker demo application. It uses Playwright Test, page objects, isolated test data, parallel workers, trace/screenshot-on-failure, HTML reports, and Allure results.

## Requirements

- Node.js 20 or newer and npm
- Chromium installed for Playwright

## Install

```shell
npm ci
npx playwright install chromium
```

## Run tests

```shell
npm test
npm run test:api
npm run test:hybrid
npm run typecheck
```

Run headed or interactively while debugging:

```shell
npm run test:headed
npm run test:ui
```

The test suite creates bookings in the public demo application. API-created bookings are deleted after each test. The browser test follows the same public UI flow as the Java reference suite. Use this framework against a controlled environment for reliable or production testing.

## Reports

Playwright creates an HTML report in `playwright-report`; open it with:

```shell
npm run report
```

Allure test results are written to `allure-results`. Generate and open a local Allure report with:

```shell
npm run allure:generate
npm run allure:open
```

Review screenshots, traces, and report attachments before publishing them. They may contain test data or other sensitive information.

## Configuration

Defaults target `https://automationintesting.online`. Override URLs and test credentials with environment variables:

- `UI_BASE_URL`
- `API_BASE_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `HEADLESS=false` to show the browser

The committed demo defaults are for the public test application only. Do not put real credentials in source control.

## Jenkins

The root `Jenkinsfile` is for a Windows Jenkins agent. Configure Jenkins tools named `Node22` and `JDK21`, install the NodeJS and Allure plugins, and configure an Allure Commandline installation. Create a Pipeline job using **Pipeline script from SCM** and point it at this repository. The pipeline installs Chromium, type-checks, runs the suite, and publishes Allure and Playwright artifacts.
