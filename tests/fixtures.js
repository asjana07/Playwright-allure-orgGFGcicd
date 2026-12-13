const { test, expect } = require('@playwright/test');

test.afterEach(async ({ page, browser }, testInfo) => {
  const openPages = browser.contexts()
    .flatMap(context => context.pages())
    .filter(candidate => !candidate.isClosed());
  const screenshotPage = openPages.findLast(candidate => candidate.url() !== 'about:blank') ?? page;
  const status = testInfo.status ?? 'unknown';

  await testInfo.attach(`Screenshot (${status})`, {
    body: await screenshotPage.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
});

module.exports = { test, expect };
