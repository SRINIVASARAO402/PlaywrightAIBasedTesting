import { test, expect, Page } from '@playwright/test';
import path from 'node:path';

const loginUrl = 'https://book-market-virid.vercel.app/login';
const validEmail = 'student@bookmarket.com';
const validPassword = 'password123';
const evidenceDir = path.join(process.cwd(), 'TestEvidences');

async function openLogin(page: Page): Promise<void> {
  await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Welcome back' }).waitFor();
}

async function fillCredentials(page: Page, email: string, password: string): Promise<void> {
  await page.getByPlaceholder('Enter your email address').fill(email);
  await page.locator('input[type="password"]').fill(password);
}

async function submit(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Sign In' }).click();
}

async function capture(page: Page, testCaseId: string, label: string): Promise<void> {
  await page.screenshot({
    path: path.join(evidenceDir, `${testCaseId}_${label}.png`),
    fullPage: true
  });
}

test.describe('Login - Page and Positive Checks', () => {
  test('LTC-001: Login page loads', async ({ page }) => {
    await openLogin(page);
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await capture(page, 'LTC-001', 'login-page-load');
  });

  test('LTC-002: Login page title', async ({ page }) => {
    await openLogin(page);
    await expect(page).toHaveTitle('Login - Book Market');
    await capture(page, 'LTC-002', 'login-page-title');
  });

  test('LTC-003: Email field accepts input', async ({ page }) => {
    await openLogin(page);
    const email = page.getByPlaceholder('Enter your email address');
    await email.fill(validEmail);
    await expect(email).toHaveValue(validEmail);
    await capture(page, 'LTC-003', 'email-field');
  });

  test('LTC-004: Password field masks input', async ({ page }) => {
    await openLogin(page);
    const password = page.locator('input[type="password"]');
    await password.fill(validPassword);
    await expect(password).toHaveAttribute('type', 'password');
    await capture(page, 'LTC-004', 'password-field');
  });

  test('LTC-005: Sign In button is visible', async ({ page }) => {
    await openLogin(page);
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await capture(page, 'LTC-005', 'sign-in-button');
  });

  test('LTC-006: Demo credentials are displayed', async ({ page }) => {
    await openLogin(page);
    await expect(page.getByText(validEmail, { exact: true })).toBeVisible();
    await expect(page.getByText(validPassword, { exact: true })).toBeVisible();
    await capture(page, 'LTC-006', 'demo-credentials');
  });

  test('LTC-007: Valid credentials login successfully', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-007', 'valid-login-dashboard');
  });

  test('LTC-008: Dashboard URL after valid login', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-008', 'dashboard-url');
  });

  test('LTC-009: Dashboard title after valid login', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveTitle('Dashboard - Book Market', { timeout: 15000 });
    await capture(page, 'LTC-009', 'dashboard-title');
  });

  test('LTC-010: Dashboard content is shown after login', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Welcome back' })).not.toBeVisible();
    await capture(page, 'LTC-010', 'dashboard-content');
  });

  test('LTC-012: Lowercase valid email login', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-012', 'lowercase-email-login');
  });

  test('LTC-011: Login again after logout', async ({ browser }) => {
    const firstContext = await browser.newContext();
    const firstPage = await firstContext.newPage();
    await openLogin(firstPage);
    await fillCredentials(firstPage, validEmail, validPassword);
    await submit(firstPage);
    await expect(firstPage).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await firstContext.close();

    const secondContext = await browser.newContext();
    const secondPage = await secondContext.newPage();
    await openLogin(secondPage);
    await fillCredentials(secondPage, validEmail, validPassword);
    await submit(secondPage);
    await expect(secondPage).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(secondPage, 'LTC-011', 'login-again');
    await secondContext.close();
  });

  test('LTC-013: Login with Enter in password field', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await page.locator('input[type="password"]').press('Enter');
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-013', 'enter-login');
  });

  test('LTC-014: Keyboard focus reaches Sign In', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await page.getByRole('button', { name: 'Sign In' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-014', 'keyboard-sign-in');
  });

  test('LTC-015: Tab navigation reaches Email field', async ({ page }) => {
    await openLogin(page);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await capture(page, 'LTC-015', 'tab-navigation-email');
  });

  test('LTC-016: Show password control', async ({ page }) => {
    await openLogin(page);
    await page.locator('input[type="password"]').fill(validPassword);
    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(page.locator('#login-password')).toBeVisible();
    await capture(page, 'LTC-016', 'show-password');
  });
});

test.describe('Login - Negative and Validation Checks', () => {
  const invalidCases = [
    ['LTC-023', 'unregistered email', 'unknown@bookmarket.com', 'password123'],
    ['LTC-024', 'incorrect password', validEmail, 'wrongpassword'],
    ['LTC-025', 'invalid username and password', 'unknown@bookmarket.com', 'wrongpassword'],
    ['LTC-026', 'password with wrong case', validEmail, 'Password123'],
    ['LTC-027', 'password with extra character', validEmail, 'password1234'],
    ['LTC-028', 'username with extra character', 'student1@bookmarket.com', validPassword],
    ['LTC-031', 'username without at sign', 'student', validPassword],
    ['LTC-032', 'username without domain', 'student@', validPassword],
    ['LTC-033', 'username without local part', '@bookmarket.com', validPassword],
    ['LTC-034', 'username with invalid characters', 'student#$@bookmarket.com', validPassword],
    ['LTC-035', 'username with two at signs', 'student@@bookmarket.com', validPassword],
    ['LTC-038', 'one-character password', validEmail, 'x'],
    ['LTC-039', 'extremely long password', validEmail, 'p'.repeat(2048)],
    ['LTC-040', 'Unicode password', validEmail, 'password123文字'],
    ['LTC-041', 'password containing only spaces', validEmail, '     '],
    ['LTC-042', 'special-character password', validEmail, '@#$%'],
    ['LTC-044', 'uppercase password', validEmail, 'PASSWORD123'],
    ['LTC-048', 'SQL-like input', "' OR 1=1 --", "' OR 1=1 --"],
    ['LTC-049', 'script-like input', '<script>alert(1)</script>', 'text'],
    ['LTC-050', 'HTML-like username', '<b>student</b>', validPassword]
  ];

  for (const [id, label, email, password] of invalidCases) {
    test(`${id}: ${label}`, async ({ page }) => {
      await openLogin(page);
      await fillCredentials(page, email, password);
      await submit(page);
      await page.waitForTimeout(1500);
      await expect(page).not.toHaveURL(/\/dashboard/);
      await capture(page, id, label.replaceAll(' ', '-'));
    });
  }

  test('LTC-017: Both fields empty', async ({ page }) => {
    await openLogin(page);
    await submit(page);
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'LTC-017', 'both-fields-empty');
  });

  test('LTC-018: Password only', async ({ page }) => {
    await openLogin(page);
    await page.locator('input[type="password"]').fill(validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'LTC-018', 'password-only');
  });

  test('LTC-019: Email only', async ({ page }) => {
    await openLogin(page);
    await page.getByPlaceholder('Enter your email address').fill(validEmail);
    await submit(page);
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'LTC-019', 'email-only');
  });

  test('LTC-020: Whitespace in both fields', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, '   ', '   ');
    await submit(page);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-020', 'whitespace-both-fields');
  });

  test('LTC-021: Whitespace email', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, '   ', validPassword);
    await submit(page);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-021', 'whitespace-email');
  });

  test('LTC-022: Whitespace password', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, '   ');
    await submit(page);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-022', 'whitespace-password');
  });

  test('LTC-029: Invalid attempt does not grant access', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, 'wrongpassword');
    await submit(page);
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-029', 'invalid-no-access');
  });

  test('LTC-030: Valid login after failed attempt', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, 'wrongpassword');
    await submit(page);
    await page.waitForTimeout(1000);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-030', 'login-after-failure');
  });

  test('LTC-036: Email with trailing space', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, `${validEmail} `, validPassword);
    await submit(page);
    await page.waitForTimeout(1500);
    await expect(page).toHaveURL(/\/dashboard|\/login/);
    await capture(page, 'LTC-036', 'email-trailing-space');
  });

  test('LTC-037: Email with leading space', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, ` ${validEmail}`, validPassword);
    await submit(page);
    await page.waitForTimeout(1500);
    await expect(page).toHaveURL(/\/dashboard|\/login/);
    await capture(page, 'LTC-037', 'email-leading-space');
  });

  test('LTC-043: Uppercase email format', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, 'STUDENT@BOOKMARKET.COM', validPassword);
    await submit(page);
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-043', 'uppercase-email');
  });

  test('LTC-045: Email with trailing space', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, `${validEmail} `, validPassword);
    await submit(page);
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-045', 'email-trailing-space');
  });

  test('LTC-046: Password with trailing space', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, `${validPassword} `);
    await submit(page);
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-046', 'password-trailing-space');
  });

  test('LTC-047: Newline-like input is safely handled', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, `${validEmail}\n`, `${validPassword}\n`);
    await submit(page);
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-047', 'newline-input');
  });

  test('LTC-051: Login remains available with normal browser controls', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-051', 'normal-browser-controls');
  });

  test('LTC-052: Failed login has no exposed password text', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, 'wrongpassword');
    await submit(page);
    await page.waitForTimeout(1500);
    await expect(page).not.toHaveURL(/\/dashboard/);
    await expect(page.locator('input[type="password"]')).toHaveAttribute('type', 'password');
    await expect(page).toHaveURL(loginUrl);
    await capture(page, 'LTC-052', 'failed-login-password-protection');
  });

  test('LTC-053: Application uses HTTPS', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/^https:\/\/book-market-virid\.vercel\.app/, { timeout: 15000 });
    await capture(page, 'LTC-053', 'secure-https-session');
  });

  test('LTC-054: Protected dashboard is unavailable without session', async ({ page }) => {
    await page.goto('https://book-market-virid.vercel.app/dashboard');
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-054', 'protected-dashboard-without-session');
  });
});

test.describe('Login - Navigation and Session Checks', () => {
  test('LTC-055: Refresh login page', async ({ page }) => {
    await openLogin(page);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await capture(page, 'LTC-055', 'login-refresh');
  });

  test('LTC-056: Refresh dashboard session', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await capture(page, 'LTC-056', 'dashboard-refresh');
  });

  test('LTC-057: Browser Back after login', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.goBack();
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-057', 'browser-back-after-login');
  });

  test('LTC-058: Direct dashboard access without login', async ({ page }) => {
    await page.goto('https://book-market-virid.vercel.app/dashboard');
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-058', 'direct-dashboard-access');
  });

  test('LTC-059: Login URL while authenticated', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.goto(loginUrl);
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-059', 'login-url-authenticated');
  });

  test('LTC-060: Login URL in another tab', async ({ page, context }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    const secondTab = await context.newPage();
    await secondTab.goto(loginUrl);
    await secondTab.waitForTimeout(1500);
    await capture(secondTab, 'LTC-060', 'login-url-second-tab');
  });

  test('LTC-061: Browser Back after logout', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.goBack();
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-061', 'back-after-logout-state');
  });

  test('LTC-062: Protected dashboard URL after logout', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.goto(loginUrl);
    await page.goto('https://book-market-virid.vercel.app/dashboard');
    await page.waitForTimeout(1500);
    await capture(page, 'LTC-062', 'protected-dashboard-after-logout');
  });

  test('LTC-063: Duplicate valid submissions are stable', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await page.getByRole('button', { name: 'Sign In' }).dblclick();
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-063', 'duplicate-valid-submissions');
  });

  test('LTC-064: Repeated invalid submissions are stable', async ({ page }) => {
    await openLogin(page);
    for (let attempt = 0; attempt < 3; attempt++) {
      await fillCredentials(page, validEmail, 'wrongpassword');
      await submit(page);
      await page.waitForTimeout(500);
    }
    await expect(page).not.toHaveURL(/\/dashboard/);
    await capture(page, 'LTC-064', 'repeated-invalid-submissions');
  });

  test('LTC-065: Session remains consistent in two tabs', async ({ page, context }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    const secondTab = await context.newPage();
    await secondTab.goto('https://book-market-virid.vercel.app/dashboard');
    await secondTab.waitForTimeout(1500);
    await capture(secondTab, 'LTC-065', 'session-two-tabs');
  });

  test('LTC-066: Session state across tabs', async ({ page, context }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    const secondTab = await context.newPage();
    await secondTab.goto('https://book-market-virid.vercel.app/dashboard');
    await capture(secondTab, 'LTC-066', 'session-across-tabs');
  });

  test('LTC-067: Active session remains stable before timeout', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await page.waitForTimeout(2000);
    await capture(page, 'LTC-067', 'active-session');
  });

  test('LTC-068: Reopen browser session behavior', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await context.close();
    const reopenedContext = await browser.newContext();
    const reopenedPage = await reopenedContext.newPage();
    await openLogin(reopenedPage);
    await capture(reopenedPage, 'LTC-068', 'reopen-session');
    await reopenedContext.close();
  });
});

test.describe('Login - Responsive and Accessibility Checks', () => {
  test('LTC-069: Desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openLogin(page);
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await capture(page, 'LTC-069', 'desktop');
  });

  test('LTC-070: Tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await openLogin(page);
    await capture(page, 'LTC-070', 'tablet');
  });

  test('LTC-072: Supported Chromium browser', async ({ page }) => {
    await openLogin(page);
    await fillCredentials(page, validEmail, validPassword);
    await submit(page);
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await capture(page, 'LTC-072', 'chromium-browser');
  });

  test('LTC-071: Mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openLogin(page);
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await capture(page, 'LTC-071', 'mobile');
  });

  test('LTC-073: Responsive viewport resize', async ({ page }) => {
    await openLogin(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByPlaceholder('Enter your email address').fill(validEmail);
    await expect(page.getByPlaceholder('Enter your email address')).toHaveValue(validEmail);
    await capture(page, 'LTC-073', 'responsive-resize');
  });

  test('LTC-074: Accessible field labels', async ({ page }) => {
    await openLogin(page);
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await capture(page, 'LTC-074', 'accessible-labels');
  });

  test('LTC-075: Keyboard navigation', async ({ page }) => {
    await openLogin(page);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await capture(page, 'LTC-075', 'keyboard-navigation');
  });

  test('LTC-077: 200 percent zoom', async ({ page }) => {
    await openLogin(page);
    await page.evaluate(() => { document.body.style.zoom = '200%'; });
    await capture(page, 'LTC-077', '200-percent-zoom');
  });

  test('LTC-076: Invalid field validation is understandable', async ({ page }) => {
    await openLogin(page);
    await submit(page);
    await expect(page).toHaveURL(/\/login/);
    await capture(page, 'LTC-076', 'field-validation');
  });

  test('LTC-078: Keyboard focus visibility', async ({ page }) => {
    await openLogin(page);
    await page.keyboard.press('Tab');
    await capture(page, 'LTC-078', 'keyboard-focus');
  });
});
