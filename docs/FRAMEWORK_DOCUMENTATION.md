# Sauce Demo Playwright Framework Documentation

## 1. Purpose

This framework automates end-to-end testing for [Sauce Demo](https://www.saucedemo.com/), a sample e-commerce application used for UI automation practice.

The tests validate that a user can authenticate, browse products, sort inventory, manage the cart, complete checkout, use navigation controls, and receive correct validation messages for negative scenarios.

## 2. Technology Stack

| Area | Tool |
| --- | --- |
| Test runner | Playwright Test |
| Language | JavaScript |
| Browser | Chromium |
| Design pattern | Page Object Model |
| Reports | Playwright HTML report |
| CI | GitHub Actions |

## 3. Application Under Test

| Item | Value |
| --- | --- |
| Application | Sauce Demo |
| Default URL | `https://www.saucedemo.com` |
| Application type | Demo e-commerce site |
| Primary user journey | Login, add products to cart, checkout, complete order |

## 4. Framework Goals

- Keep tests readable and maintainable.
- Store locators and page actions inside page objects.
- Store reusable data separately from tests.
- Keep assertions close to page behavior.
- Support smoke and regression execution.
- Support local and GitHub Actions execution.
- Capture reports, screenshots, videos, and traces for debugging.

## 5. Folder Structure

| Path | Purpose |
| --- | --- |
| `pages/` | Page objects, locators, page actions, and page-level assertions |
| `tests/` | Test specs grouped by feature area |
| `tests/support/` | Custom Playwright fixtures |
| `test-data/` | Test users, products, and checkout data |
| `utils/` | Utility code such as environment variable loading |
| `.github/workflows/` | GitHub Actions workflow |
| `playwright.config.js` | Playwright runtime configuration |
| `README.md` | Quick-start project guide |
| `docs/` | Detailed framework and test documentation |

## 6. Page Object Model

The framework uses Page Object Model to keep selectors and reusable page behavior out of test specs.

Current page objects:

| Page Object | Responsibility |
| --- | --- |
| `BasePage.js` | Shared header, cart badge, burger menu, logout, reset app state |
| `LoginPage.js` | Login page fields, login action, login error assertions |
| `InventoryPage.js` | Product list, sorting, add/remove cart, product details navigation |
| `ProductDetailsPage.js` | Product detail assertions, add/remove cart, back navigation |
| `CartPage.js` | Cart assertions, remove item, checkout, continue shopping |
| `CheckoutInformationPage.js` | Customer information form and validation errors |
| `CheckoutOverviewPage.js` | Order overview, product count, item totals, finish/cancel |
| `CheckoutCompletePage.js` | Order completion message and back-home action |

## 7. Test Data

| File | Data |
| --- | --- |
| `test-data/users.js` | Standard, locked-out, optional special users, invalid user |
| `test-data/products.js` | Product names and prices used in assertions |
| `test-data/checkout.js` | Checkout customer information |

Credentials are read from environment variables. Locally, create `.env` from `.env.example`.

```powershell
Copy-Item .env.example .env
```

Example Sauce Demo values:

```text
BASE_URL=https://www.saucedemo.com
USER_EMAIL=standard_user
USER_PASSWORD=secret_sauce
LOCKED_OUT_USER_EMAIL=locked_out_user
LOCKED_OUT_USER_PASSWORD=secret_sauce
```

## 8. How To Install

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

Use `npm.cmd` and `npx.cmd` on Windows PowerShell if script execution policy blocks plain `npm` or `npx`.

## 9. How To Run

Run the full suite:

```powershell
npm.cmd test
```

Run smoke tests:

```powershell
npm.cmd run test:smoke
```

Run regression tests:

```powershell
npm.cmd run test:regression
```

Run headed:

```powershell
npm.cmd run test:headed
```

Open the latest HTML report:

```powershell
npm.cmd run report
```

## 10. Test Types

| Suite | Command | Purpose |
| --- | --- | --- |
| Full | `npm.cmd test` | Runs all tests with one worker |
| Smoke | `npm.cmd run test:smoke` | Runs critical path tests tagged `@smoke` |
| Regression | `npm.cmd run test:regression` | Runs broader feature coverage tagged `@regression` |
| Parallel | `npm.cmd run test:parallel` | Runs with Playwright's default parallelism |

The default full suite uses one worker because the tests run against a shared public demo site.

## 11. Reports And Artifacts

| Artifact | Location | When Created |
| --- | --- | --- |
| HTML report | `playwright-report/` | After each test run |
| Test results | `test-results/` | During test execution |
| Screenshot | `test-results/` | Only on failure |
| Video | `test-results/` | Retained only on failure |
| Trace | `test-results/` | On first retry |

## 12. Coding Standards

- Keep selectors inside page objects.
- Keep test files focused on user journeys and expected outcomes.
- Use `data-test` attributes whenever available.
- Put repeated data in `test-data/`.
- Put shared setup in fixtures under `tests/support/`.
- Keep test names business-readable and include tags such as `@smoke` and `@regression`.
- Use explicit assertions after important navigation or state changes.
- Avoid hard waits. Prefer Playwright locators and expectations.

## 13. GitHub Actions

The workflow in `.github/workflows/playwright.yml` supports:

- Manual execution through `workflow_dispatch`.
- Daily scheduled execution at `03:30 UTC`, which is `09:00 AM IST`.
- `all`, `smoke`, and `regression` suite selection for manual runs.
- HTML report artifact upload.
- Failure artifact upload for screenshots, videos, and traces.

Required GitHub secrets:

| Secret | Purpose |
| --- | --- |
| `BASE_URL` | Application URL |
| `USER_EMAIL` | Standard user login |
| `USER_PASSWORD` | Standard user password |

Optional GitHub secrets:

| Secret | Purpose |
| --- | --- |
| `LOCKED_OUT_USER_EMAIL` | Locked-out user negative test |
| `LOCKED_OUT_USER_PASSWORD` | Locked-out user password |

## 14. Maintenance Guidelines

- Add a new page object when a new application page is tested.
- Add reusable actions to page objects, not directly to specs.
- Add a test case to `docs/TEST_CASES.md` whenever a new test is created.
- Keep smoke tests small and stable.
- Use regression tests for broader edge-case coverage.
- Review failed screenshots/videos before changing assertions.
- Do not commit `.env`, reports, videos, screenshots, or traces.

