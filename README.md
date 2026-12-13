# Playwright CI Suite — Sauce Demo

End-to-end UI test suite for [saucedemo.com](https://www.saucedemo.com), built with Playwright + TypeScript and following the Page Object Model. Runs automatically on every push via GitHub Actions.

![Playwright Tests](https://github.com/andre-albuquerque-dev/playwright-ci-suite/actions/workflows/playwright.yml/badge.svg)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/report-dark.png">
  <img alt="Playwright HTML report from a GitHub Actions run: 24 of 24 tests passed on Chromium and Firefox, 0 flaky" src="docs/report-light.png">
</picture>

*HTML report from a GitHub Actions run: 12 test cases × 2 browsers, 24/24 passed, 0 flaky.*

## What this covers

- **Login** — valid login, locked-out user, wrong password, empty credentials
- **Inventory** — product listing, price sorting, add-to-cart badge count
- **Cart** — item added/removed, checkout navigation
- **Checkout** — happy path to confirmation, missing required field validation

12 test cases across 4 feature areas, mixing happy-path and negative scenarios.

## Architecture

Page Object Model: each page (`pages/`) exposes locators and actions; test specs (`tests/`) only call those methods, never raw selectors. Test data lives in `fixtures/test-users.ts`, separated from test logic.

## Running locally

```bash
npm install
npx playwright install
npx playwright test
```

View the HTML report after a run:

```bash
npx playwright show-report
```

## Design decision

I chose Page Object Model over flat scripts because the four flows tested here (login, inventory, cart, checkout) share components across specs — the cart badge check, for example, is asserted in both `inventory.spec.ts` and `cart.spec.ts`. Centralizing locators in page objects means a UI change only requires updating one file, not every spec that touches that element.

## Reliability

Tests wait for the UI with web-first assertions (`expect(locator).toHaveCount(...)`, `toHaveText(...)`) instead of reading it once, a common source of flaky UI tests. The suite was verified with `--repeat-each=5` on Chromium and Firefox with retries disabled: 120/120 passed.

## CI

Every push to `main` and every pull request triggers the suite on GitHub Actions (Chromium + Firefox). The HTML report is uploaded as a workflow artifact, even on failure, so failures can be inspected without re-running locally.