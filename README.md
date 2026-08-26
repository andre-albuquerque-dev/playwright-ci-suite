# Playwright CI Suite — Sauce Demo

End-to-end UI test suite for [saucedemo.com](https://www.saucedemo.com), built with Playwright + TypeScript and following the Page Object Model. Runs automatically on every push via GitHub Actions.

![Playwright Tests](https://github.com/andre-albuquerque-dev/playwright-ci-suite/actions/workflows/playwright.yml/badge.svg)

## What this covers

- **Login** — valid login, locked-out user, wrong password, empty credentials
- **Inventory** — product listing, price sorting, add-to-cart badge count
- **Cart** — item added/removed, checkout navigation
- **Checkout** — happy path to confirmation, missing required field validation

12 test cases across 4 feature areas, mixing happy-path and negative scenarios.

## Architecture

Page Object Model: each page (`pages/`) exposes locators and actions; test specs (`tests/`) only call those methods, never raw selectors. Test data lives in `fixtures/test-users.ts`, separated from test logic.

## Running locally

\`\`\`bash
npm install
npx playwright install
npx playwright test
\`\`\`

View the HTML report after a run:

\`\`\`bash
npx playwright show-report
\`\`\`

## Design decision

I chose Page Object Model over flat scripts because the four flows tested here (login, inventory, cart, checkout) share components across specs — the cart badge check, for example, is asserted in both `inventory.spec.ts` and `cart.spec.ts`. Centralizing locators in page objects means a UI change only requires updating one file, not every spec that touches that element.

## CI

Every push to `main` and every pull request triggers the suite on GitHub Actions (Chromium + Firefox). The HTML report is uploaded as a workflow artifact, even on failure, so failures can be inspected without re-running locally.