# Sauce Demo Playwright E2E Framework

JavaScript Playwright framework using Page Object Model for Sauce Demo end-to-end testing.

## Setup

```powershell
npm.cmd install
npx.cmd playwright install
```

Create a local `.env` file from [.env.example](C:/Users/pci61/Documents/Demo22526/.env.example) and provide your own values:

```powershell
Copy-Item .env.example .env
```

## Run Tests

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

Run with Playwright's default parallelism:

```powershell
npm.cmd run test:parallel
```

Run headed:

```powershell
npm.cmd run test:headed
```

Open the HTML report:

```powershell
npm.cmd run report
```

## Structure

- `pages/` contains page objects and page-level assertions.
- `tests/` contains test scenarios.
- `tests/support/` contains reusable Playwright fixtures.
- `test-data/` contains reusable test data.
- `docs/` contains detailed framework and test case documentation.
- `playwright.config.js` contains browser, reporting, timeout, and artifact settings.
- `.github/workflows/playwright.yml` runs the suite remotely in GitHub Actions.

## Documentation

- [Framework Documentation](C:/Users/pci61/Documents/Demo22526/docs/FRAMEWORK_DOCUMENTATION.md)
- [Detailed Test Cases](C:/Users/pci61/Documents/Demo22526/docs/TEST_CASES.md)

## Coverage

- Authentication: successful login, locked-out user, invalid credentials, missing username, missing password, dismissing login errors, logout, and post-logout access control.
- Inventory: product list validation, name sorting, price sorting, add/remove cart behavior, product detail page, and reset app state.
- Cart: selected products, item removal, continue shopping, and empty-cart checkout start.
- Checkout: happy-path order completion, item/tax/total validation, required field validation, cancel from information page, and cancel from overview page.
- Navigation: burger menu open/close, all items navigation, about link, and protected route redirects.

## Notes

- The default `npm.cmd test` script uses one worker because this suite runs against a public live demo site and is more stable when requests are serialized.
- PowerShell may block the plain `npm` shim on some Windows machines. Use `npm.cmd` and `npx.cmd` if that happens.

## GitHub Actions

The workflow runs on `ubuntu-latest` and is configured in [.github/workflows/playwright.yml](C:/Users/pci61/Documents/Demo22526/.github/workflows/playwright.yml).

Triggers:

- Scheduled daily at `03:30 UTC`, which is `09:00 AM IST`.
- Manual execution through `workflow_dispatch`.
- Manual runs can choose `all`, `smoke`, or `regression`.

Required GitHub Secrets:

- `BASE_URL`
- `USER_EMAIL`
- `USER_PASSWORD`

Optional GitHub Secrets:

- `LOCKED_OUT_USER_EMAIL`
- `LOCKED_OUT_USER_PASSWORD`

For Sauce Demo, `USER_EMAIL` can contain the site username. Keep credentials in GitHub Secrets only; do not commit them.

## CI Best Practices

- Use `npm ci` in CI so dependency installation follows `package-lock.json`.
- Run CI with one worker when testing a shared public environment.
- Keep retries enabled only in CI; this framework uses `2` retries for CI and `0` locally.
- Keep traces on first retry, screenshots only on failure, and videos only on failure to control storage size.
- Fail early when required secrets are missing.
- Keep smoke tests small and fast; use regression for broader scheduled coverage.

## Artifact Retention

- HTML report: keep for `14` days. This is useful for reviewing normal scheduled runs.
- Failure artifacts: keep for `7` days. Screenshots, videos, and traces are usually only needed while debugging.
- Increase retention for release branches or regulated audit needs, and reduce it for high-frequency schedules.
