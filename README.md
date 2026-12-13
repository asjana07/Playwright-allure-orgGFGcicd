# Playwright Automation

## Allure reports   Author : @asjana07

Playwright writes Allure result files to `allure-results/` and keeps the existing
HTML report in `playwright-report/`. Every test attaches one full-page screenshot
to its Allure result during teardown, labeled with the test outcome.

```bash
npm ci
npx playwright install
npm test
npm run allure:generate
npm run allure:open
```

Report generation requires Java 17. Generated test results and reports are
ignored by Git.
