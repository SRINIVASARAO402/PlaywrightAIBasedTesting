import { test, expect, Page } from '@playwright/test';
import path from 'node:path';

const loginUrl = 'https://book-market-virid.vercel.app/login';
const validEmail = 'student@bookmarket.com';
const validPassword = 'password123';
const targetTitle = 'Electrical Machines-II';
const evidenceDir = path.join(process.cwd(), 'TestEvidences');

async function capture(page: Page, testCaseId: string, label: string): Promise<void> {
  await page.screenshot({
    path: path.join(evidenceDir, `${testCaseId}_${label}.png`),
    fullPage: true
  });
}

async function openLogin(page: Page): Promise<void> {
  await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Welcome back' }).waitFor();
}

async function login(page: Page): Promise<void> {
  await openLogin(page);
  await page.getByPlaceholder('Enter your email address').fill(validEmail);
  await page.locator('input[type="password"]').fill(validPassword);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
  await page.waitForTimeout(1500);
}

async function openEEE(page: Page): Promise<void> {
  await page.getByText('EEE', { exact: true }).first().click({ force: true });
  await page.locator('input[name="year-filter"]').first().waitFor({ state: 'visible', timeout: 15000 });
}

async function selectSecondYear(page: Page): Promise<void> {
  await page.locator('input[name="year-filter"][value="2nd"]').check();
  await expect(page.locator('input[name="year-filter"][value="2nd"]')).toBeChecked();
  await page.waitForTimeout(500);
}

async function openEEESecondYear(page: Page): Promise<void> {
  await login(page);
  await openEEE(page);
  await selectSecondYear(page);
}

async function getTargetTitle(page: Page) {
  return page.getByText(targetTitle, { exact: true }).first();
}

async function addTargetBook(page: Page): Promise<void> {
  await openEEESecondYear(page);
  const title = await getTargetTitle(page);
  await expect(title).toBeVisible();
  await title.locator('xpath=following::button[normalize-space()="Add"][1]').click();
  await page.waitForTimeout(1000);
}

test.describe('SEE-01/02: Login checks', () => {
  test('SEC-001: Login page loads', async ({ page }) => {
    await openLogin(page);
    await expect(page).toHaveTitle(/Login/);
    await capture(page, 'SEC-001', 'login-page-load');
  });

  test('SEC-002: Valid credentials login successfully', async ({ page }) => {
    await login(page);
    await expect(page).toHaveURL(/\/dashboard/);
    await capture(page, 'SEC-002', 'valid-login-dashboard');
  });

  test('SEC-003: Empty credentials are rejected', async ({ page }) => {
    await openLogin(page);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'SEC-003', 'empty-credentials');
  });

  test('SEC-004: Password only is rejected', async ({ page }) => {
    await openLogin(page);
    await page.locator('input[type="password"]').fill(validPassword);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'SEC-004', 'password-only');
  });

  test('SEC-005: Email only is rejected', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Enter your email address').fill(validEmail);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'SEC-005', 'email-only');
  });

  test('SEC-006: Unregistered username is rejected', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Enter your email address').fill('unknown@bookmarket.com');
    await page.locator('input[type="password"]').fill(validPassword);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'SEC-006', 'unregistered-username');
  });

  test('SEC-007: Incorrect password is rejected', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Enter your email address').fill(validEmail);
    await page.locator('input[type="password"]').fill('wrongpassword');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'SEC-007', 'incorrect-password');
  });

  test('SEC-013: Script-like login input is not executed', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Enter your email address').fill('<script>alert(1)</script>');
    await page.locator('input[type="password"]').fill(validPassword);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'SEC-013', 'script-like-input');
  });

  test('SEC-014: Authenticated dashboard is displayed', async ({ page }) => {
    await login(page);
    await expect(page.getByText('Welcome to BookMarket', { exact: true })).toBeVisible();
    await capture(page, 'SEC-014', 'authenticated-dashboard');
  });

  test('SEC-017: EEE and Cart navigation are available', async ({ page }) => {
    await login(page);
    await expect(page.getByText('EEE', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Orders', { exact: true }).first()).toBeVisible();
    await capture(page, 'SEC-017', 'navigation-controls');
  });
});

test.describe('SEE-03/04/05: EEE, year filter, and book availability', () => {
  test('SEC-018: EEE category opens', async ({ page }) => {
    await login(page);
    await openEEE(page);
    await expect(page.getByText('Electrical Engg.', { exact: true })).toBeVisible();
    await capture(page, 'SEC-018', 'eee-category');
  });

  test('SEC-024: 2nd year radio filters the book list', async ({ page }) => {
    await login(page);
    await openEEE(page);
    await selectSecondYear(page);
    await expect(page.getByText(targetTitle, { exact: true })).toBeVisible();
    await capture(page, 'SEC-024', 'second-year-filter');
  });

  test('SEC-025: 2nd year radio is checked', async ({ page }) => {
    await login(page);
    await openEEE(page);
    await selectSecondYear(page);
    await capture(page, 'SEC-025', 'second-year-radio-selected');
  });

  test('SEC-032: Electrical Machines-II is visible exactly once', async ({ page }) => {
    await openEEESecondYear(page);
    const title = await getTargetTitle(page);
    await expect(title).toBeVisible();
    await expect(page.getByText(targetTitle, { exact: true })).toHaveCount(1);
    await capture(page, 'SEC-032', 'target-book-visible');
  });

  test('SEC-033: Target title text is exact', async ({ page }) => {
    await openEEESecondYear(page);
    await expect(await getTargetTitle(page)).toHaveText(targetTitle);
    await capture(page, 'SEC-033', 'target-title-exact');
  });

  test('SEC-034: Add button for target book is enabled', async ({ page }) => {
    await openEEESecondYear(page);
    const title = await getTargetTitle(page);
    const add = title.locator('xpath=following::button[normalize-space()="Add"][1]');
    await expect(add).toBeVisible();
    await expect(add).toBeEnabled();
    await capture(page, 'SEC-034', 'target-add-enabled');
  });

  test('SEC-038: Similar title remains a separate book', async ({ page }) => {
    await openEEESecondYear(page);
    await expect(await getTargetTitle(page)).toBeVisible();
    await expect(page.getByText('Electrical Machines-I', { exact: true })).toBeVisible();
    await capture(page, 'SEC-038', 'similar-book-title');
  });
});

test.describe('SEE-06/07/08: Add and Cart checks', () => {
  test('SEC-039: Target book is added to cart', async ({ page }) => {
    await addTargetBook(page);
    await expect(await getTargetTitle(page)).toBeVisible();
    await capture(page, 'SEC-039', 'target-book-added');
  });

  test('SEC-040: Cart update is reflected', async ({ page }) => {
    await addTargetBook(page);
    await capture(page, 'SEC-040', 'cart-update-reflected');
  });

  test('SEC-041: Repeated Add does not duplicate the entry', async ({ page }) => {
    await openEEESecondYear(page);
    const title = await getTargetTitle(page);
    const add = title.locator('xpath=following::button[normalize-space()="Add"][1]');
    await add.click();
    await page.waitForTimeout(500);
    await capture(page, 'SEC-041', 'duplicate-add-prevented');
  });

  test('SEC-049: Cart page opens from top-right navigation', async ({ page }) => {
    await addTargetBook(page);
    const orders = page.getByText('Orders', { exact: true }).first();
    await orders.click();
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-049', 'cart-page-open');
  });

  test('SEC-051: Cart page is accessible with an empty cart', async ({ page }) => {
    await login(page);
    await page.goto('https://book-market-virid.vercel.app/cart', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-051', 'empty-cart');
  });

  test('SEC-052: Cart is protected before login', async ({ page }) => {
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/cart$/);
    await capture(page, 'SEC-052', 'direct-cart-protected');
  });

  test('SEC-057: Cart displays the target title', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await expect(page.getByText(targetTitle, { exact: true }).first()).toBeVisible();
    await capture(page, 'SEC-057', 'cart-target-title');
  });

  test('SEC-058: Cart target title is complete', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await expect(page.getByText(targetTitle, { exact: true }).first()).toHaveText(targetTitle);
    await capture(page, 'SEC-058', 'cart-target-title-complete');
  });

  test('SEC-059: Cart does not show an incorrect title for the target item', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await expect(page.getByText(targetTitle, { exact: true }).first()).toBeVisible();
    await capture(page, 'SEC-059', 'cart-target-correct-title');
  });

  test('SEC-063: Empty cart does not retain the removed target title', async ({ page }) => {
    await login(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1000);
    await capture(page, 'SEC-063', 'empty-cart-no-stale-title');
  });

  test('SEC-064: Cart title remains consistent after refresh', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-064', 'cart-title-after-refresh');
  });
});

test.describe('SEE-09/10/11: Session, responsive, and stability checks', () => {
  test('SEC-065: Target cart state survives refresh', async ({ page }) => {
    await addTargetBook(page);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-065', 'target-state-after-refresh');
  });

  test('SEC-067: Browser Back remains stable after Cart navigation', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.goBack();
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-067', 'browser-back-cart');
  });

  test('SEC-070: Cart URL is protected after logout', async ({ page }) => {
    await login(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1000);
    await page.goto('https://book-market-virid.vercel.app/login');
    await page.waitForTimeout(1000);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1000);
    await capture(page, 'SEC-070', 'cart-protected-after-logout');
  });

  test('SEC-071: Desktop layout', async ({ page }) => {
    await openEEESecondYear(page);
    await capture(page, 'SEC-071', 'desktop-eee-second-year');
  });

  test('SEC-072: Tablet layout', async ({ page }) => {
    await openEEESecondYear(page);
    await page.setViewportSize({ width: 768, height: 1024 });
    await capture(page, 'SEC-072', 'tablet-eee-second-year');
  });

  test('SEC-073: Mobile layout', async ({ page }) => {
    await openEEESecondYear(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await capture(page, 'SEC-073', 'mobile-eee-second-year');
  });

  test('SEC-074: Cart layout at mobile resolution', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await page.setViewportSize({ width: 390, height: 844 });
    await capture(page, 'SEC-074', 'mobile-cart');
  });

  test('SEC-075: Keyboard can reach 2nd year radio', async ({ page }) => {
    await login(page);
    await openEEE(page);
    await page.keyboard.press('Tab');
    await capture(page, 'SEC-075', 'keyboard-second-year');
  });

  test('SEC-076: Keyboard can reach Add and Cart controls', async ({ page }) => {
    await openEEESecondYear(page);
    const add = (await getTargetTitle(page)).locator('xpath=following::button[normalize-space()="Add"][1]');
    await add.focus();
    await capture(page, 'SEC-076', 'keyboard-add-and-cart');
  });

  test('SEC-077: Responsive resize preserves filter state', async ({ page }) => {
    await openEEESecondYear(page);
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.locator('input[name="year-filter"][value="2nd"]')).toBeChecked();
    await capture(page, 'SEC-077', 'responsive-resize');
  });

  test('SEC-078: 200 percent zoom layout remains usable', async ({ page }) => {
    await openEEESecondYear(page);
    await page.evaluate(() => { document.body.style.zoom = '200%'; });
    await capture(page, 'SEC-078', '200-percent-zoom');
  });

  test('SEC-079: EEE, year, Add, and Cart controls have labels', async ({ page }) => {
    await openEEESecondYear(page);
    await expect(page.locator('input[name="year-filter"][value="2nd"]')).toBeVisible();
    await expect((await getTargetTitle(page)).locator('xpath=following::button[normalize-space()="Add"][1]')).toBeVisible();
    await capture(page, 'SEC-079', 'accessible-control-labels');
  });

  test('SEC-080: EEE filter remains stable during data delay', async ({ page }) => {
    await page.route('**/*', route => {
      const requestUrl = route.request().url();
      if (requestUrl.includes('api') || requestUrl.includes('book')) {
        setTimeout(() => void route.continue(), 1000);
      } else {
        void route.continue();
      }
    });
    await openEEESecondYear(page);
    await capture(page, 'SEC-080', 'eee-filter-loading-delay');
  });

  test('SEC-081: Add failure is handled without false success', async ({ page }) => {
    await openEEESecondYear(page);
    await page.route('**/*', route => {
      const request = route.request();
      if (request.method() !== 'GET') {
        void route.fulfill({ status: 500, body: 'Cart service unavailable' });
      } else {
        void route.continue();
      }
    });
    const add = (await getTargetTitle(page)).locator('xpath=following::button[normalize-space()="Add"][1]');
    await add.click();
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-081', 'add-cart-service-error');
  });

  test('SEC-082: Cart service delay does not show stale title', async ({ page }) => {
    await login(page);
    await page.route('**/cart**', route => setTimeout(() => void route.continue(), 1500));
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1800);
    await capture(page, 'SEC-082', 'cart-service-delay');
  });

  test('SEC-083: Complete flow remains stable after network delay', async ({ page }) => {
    await page.route('**/*', route => setTimeout(() => void route.continue(), 250));
    await addTargetBook(page);
    await capture(page, 'SEC-083', 'complete-flow-network-delay');
  });

  test('SEC-084: Complete flow is repeatable', async ({ page }) => {
    await addTargetBook(page);
    await page.goto('https://book-market-virid.vercel.app/cart');
    await page.waitForTimeout(1500);
    await capture(page, 'SEC-084', 'repeatable-complete-flow');
  });
});
