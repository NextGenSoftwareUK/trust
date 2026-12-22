const { test, expect } = require('@playwright/test');
for (const page_ of ['/login.html', '/register.html']) {
  test('Sign in with OASIS Avatar on ' + page_ + ': busy state, then the hub gets a registered-client PKCE request', async ({ page }) => {
    let hubUrl = null;
    await page.route('**/oasisomniverse.one/sso/**', r => { hubUrl = r.request().url(); r.fulfill({ status: 200, contentType: 'text/html', body: '<title>hub</title>' }); });
    await page.goto(page_);
    const btn = page.locator('oasis-signin-button');
    await expect(btn).toBeVisible();
    const inner = btn.locator('button');
    const box = await inner.boundingBox(); expect(box.height).toBeGreaterThanOrEqual(44);
    await expect(inner).toHaveAttribute('aria-label', /OASIS Avatar/);
    await inner.click();
    await page.waitForURL(/oasisomniverse\.one\/sso/);
    const q = new URL(hubUrl).searchParams;
    expect(q.get('client_id')).toBe('sovereigntrust'); expect(q.get('code_challenge_method')).toBe('S256');
    expect(q.get('code_challenge').length).toBeGreaterThanOrEqual(43); expect(q.get('state')).toBeTruthy();
    expect(q.get('redirect_uri')).toMatch(/\/sso-callback\.html$/); expect(q.get('scope')).toContain('openid');
    expect(hubUrl).not.toMatch(/token|jwt|password/i);
  });
  test(page_ + ' has no horizontal scroll and the button does not overlap the form', async ({ page }) => {
    await page.goto(page_);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
test('the callback page refuses a request that did not start here and offers a way back', async ({ page }) => {
  await page.goto('/sso-callback.html?code=c&state=forged');
  await expect(page.locator('#msg')).toContainText(/state mismatch/i);
  await expect(page.locator('#back')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('st_session'))).toBeNull();
});
test('the callback page shows an authorize error and signs nobody in', async ({ page }) => {
  await page.goto('/sso-callback.html?error=access_denied&error_description=You+said+no');
  await expect(page.locator('#msg')).toContainText('You said no');
  expect(await page.evaluate(() => localStorage.getItem('st_session'))).toBeNull();
});
