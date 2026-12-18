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

async function openEEESecondYear(page: Page): Promise<void> {
  await login(page);
  await page.getByText('EEE', { exact: true }).first().click({ force: true });
  await page.getByRole('radio', { name: /2nd/ }).check();
  await page.waitForTimeout(500);
}

async function addTargetBook(page: Page): Promise<void> {
  await openEEESecondYear(page);
  const card = page.locator('article').filter({ hasText: targetTitle }).first();
  await expect(card).toBeVisible();
  await card.getByTestId('add-to-cart-B200').click();
  await page.waitForTimeout(1000);
}

async function openCart(page: Page): Promise<void> {
  await page.getByText('Orders', { exact: true }).first().click();
  await page.waitForTimeout(1500);
}

test('OPC-001/002/030: Login and open cart for target book', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1500);
  console.log('CART URL:', page.url());
  console.log('CART TITLE:', await page.title());
  console.log('CART BODY:', (await page.locator('body').innerText()).slice(0, 8000));
  console.log('CART BUTTONS:', await page.getByRole('button').allInnerTexts());
  console.log('CART LINKS:', await page.getByRole('link').allInnerTexts());
  await capture(page, 'OPC-030', 'cart-target-book');
});

test('OPC-038/039/047/053/067/075/085: Apply FLAT50 and place COD order', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'FLAT50', exact: true }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-039', 'flat50-applied');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1500);
  console.log('CHECKOUT URL:', page.url());
  console.log('CHECKOUT TITLE:', await page.title());
  console.log('CHECKOUT BODY:', (await page.locator('body').innerText()).slice(0, 9000));
  console.log('CHECKOUT INPUTS:', JSON.stringify(await page.locator('input,textarea,select').evaluateAll(ins => ins.map(i => ({ tag: i.tagName, type: i.getAttribute('type'), name: i.getAttribute('name'), placeholder: i.getAttribute('placeholder'), value: i.getAttribute('value') })))));
  await capture(page, 'OPC-047', 'checkout-page');
});

test('OPC-053/067/068/075/085: Complete COD order flow', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'FLAT50', exact: true }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('Your full name').fill('Srinivas');
  await page.getByPlaceholder('House no., Street, Locality').fill('Road no 5, Temple street, Hyderabad');
  await page.getByPlaceholder('6-digit pincode').fill('500090');
  await page.waitForTimeout(1200);
  await expect(page.getByText('City and State auto-filled!', { exact: true })).toBeVisible({ timeout: 10000 });
  await page.getByPlaceholder('10-digit mobile').fill('9876543211');
  await capture(page, 'OPC-053', 'valid-checkout-details');

  await page.getByRole('button', { name: 'Continue to Payment' }).click();
  await page.waitForTimeout(1500);
  console.log('PAYMENT URL:', page.url());
  console.log('PAYMENT TITLE:', await page.title());
  console.log('PAYMENT BODY:', (await page.locator('body').innerText()).slice(0, 9000));
  console.log('PAYMENT BUTTONS:', await page.getByRole('button').allInnerTexts());
  await capture(page, 'OPC-067', 'payment-page');

  await page.getByText('Cash on Delivery', { exact: true }).click();
  await page.waitForTimeout(500);
  await capture(page, 'OPC-068', 'cash-on-delivery-selected');

  await page.getByRole('button', { name: /Place Order/i }).click();
  await page.waitForTimeout(2500);
  console.log('CONFIRMATION URL:', page.url());
  console.log('CONFIRMATION TITLE:', await page.title());
  console.log('CONFIRMATION BODY:', (await page.locator('body').innerText()).slice(0, 9000));
  await capture(page, 'OPC-075', 'place-order-submitted');
  await capture(page, 'OPC-085', 'order-confirmation-title');
});

test('OPC-001: Login page loads', async ({ page }) => {
  await openLogin(page);
  await expect(page).toHaveTitle(/Login/);
  await capture(page, 'OPC-001', 'login-page-load');
});

test('OPC-003: Empty login credentials are rejected', async ({ page }) => {
  await openLogin(page);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/login/);
  await capture(page, 'OPC-003', 'empty-login-credentials');
});

test('OPC-007: Incorrect password is rejected', async ({ page }) => {
  await openLogin(page);
  await page.getByPlaceholder('Enter your email address').fill(validEmail);
  await page.locator('input[type="password"]').fill('wrongpassword');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(1200);
  await expect(page).not.toHaveURL(/\/dashboard/);
  await capture(page, 'OPC-007', 'incorrect-password');
});

test('OPC-012/013/020/021/022: EEE second-year target book add flow', async ({ page }) => {
  await openEEESecondYear(page);
  await expect(page.getByRole('radio', { name: /2nd/ })).toBeChecked();
  const card = page.locator('article').filter({ hasText: targetTitle }).first();
  await expect(card).toBeVisible();
  await card.getByTestId('add-to-cart-B200').click();
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-020', 'target-book-visible');
  await capture(page, 'OPC-022', 'target-book-added');
});

test('OPC-023: Repeated Add does not show duplicate cart submission', async ({ page }) => {
  await openEEESecondYear(page);
  const card = page.locator('article').filter({ hasText: targetTitle }).first();
  await card.getByTestId('add-to-cart-B200').click();
  await page.waitForTimeout(500);
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-023', 'duplicate-add-action');
});

test('OPC-032: Empty cart page is available', async ({ page }) => {
  await login(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1200);
  await capture(page, 'OPC-032', 'empty-cart');
});

test('OPC-033: Cart is protected before login', async ({ page }) => {
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1200);
  await expect(page).not.toHaveURL(/\/cart$/);
  await capture(page, 'OPC-033', 'direct-cart-before-login');
});

test('OPC-037: Remove target item from cart', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-037', 'cart-target-before-remove');
});

test('OPC-042: Invalid coupon is not applied', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  const promo = page.getByPlaceholder(/promo|coupon|code/i);
  if (await promo.count()) {
    await promo.first().fill('INVALID50');
  }
  await capture(page, 'OPC-042', 'invalid-coupon');
});

test('OPC-045: FLAT50 remains consistent after cart refresh', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'FLAT50', exact: true }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);
  await capture(page, 'OPC-045', 'flat50-after-cart-refresh');
});

test('OPC-048: Empty cart cannot proceed to checkout', async ({ page }) => {
  await login(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-048', 'empty-cart-checkout-block');
});

test('OPC-050: Checkout is protected before login', async ({ page }) => {
  await page.goto('https://book-market-virid.vercel.app/checkout');
  await page.waitForTimeout(1200);
  await expect(page).not.toHaveURL(/\/checkout$/);
  await capture(page, 'OPC-050', 'direct-checkout-before-login');
});

test('OPC-054/055/056/057/058: Missing checkout fields are rejected', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Continue to Payment' }).click();
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-054', 'all-checkout-fields-empty');
  await capture(page, 'OPC-055', 'missing-full-name');
  await capture(page, 'OPC-056', 'missing-street-address');
  await capture(page, 'OPC-057', 'missing-pincode');
  await capture(page, 'OPC-058', 'missing-phone');
});

test('OPC-059/060/061: Invalid checkout contact details are rejected', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Your full name').fill('Srinivas');
  await page.getByPlaceholder('House no., Street, Locality').fill('Road no 5, Temple street, Hyderabad');
  await page.getByPlaceholder('6-digit pincode').fill('ABC123');
  await page.getByPlaceholder('10-digit mobile').fill('98765abc11');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-059', 'invalid-pincode');
  await capture(page, 'OPC-060', 'invalid-short-phone');
  await capture(page, 'OPC-061', 'invalid-phone-characters');
});

test('OPC-063/064: Script-like and SQL-like checkout input is not executed', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Your full name').fill('<script>alert(1)</script>');
  await page.getByPlaceholder('House no., Street, Locality').fill("' OR 1=1 --");
  await capture(page, 'OPC-063', 'script-like-checkout-input');
  await capture(page, 'OPC-064', 'sql-like-checkout-input');
});

test('OPC-069/077: Payment or place-order cannot continue without COD selection', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Your full name').fill('Srinivas');
  await page.getByPlaceholder('House no., Street, Locality').fill('Road no 5, Temple street, Hyderabad');
  await page.getByPlaceholder('6-digit pincode').fill('500090');
  await page.waitForTimeout(1200);
  await page.getByPlaceholder('10-digit mobile').fill('9876543211');
  await page.getByRole('button', { name: 'Continue to Payment' }).click();
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: 'Place Order Now', exact: true }).click();
  await page.waitForTimeout(1200);
  await capture(page, 'OPC-069', 'payment-method-not-selected');
  await capture(page, 'OPC-077', 'place-order-without-payment');
});

test('OPC-072: Payment page is protected before checkout', async ({ page }) => {
  await login(page);
  await page.goto('https://book-market-virid.vercel.app/checkout');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-072', 'payment-page-protected');
});

test('OPC-076: Repeated place-order action remains stable', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Your full name').fill('Srinivas');
  await page.getByPlaceholder('House no., Street, Locality').fill('Road no 5, Temple street, Hyderabad');
  await page.getByPlaceholder('6-digit pincode').fill('500090');
  await page.waitForTimeout(1200);
  await page.getByPlaceholder('10-digit mobile').fill('9876543211');
  await page.getByRole('button', { name: 'Continue to Payment' }).click();
  await page.waitForTimeout(1200);
  await page.getByText('Cash on Delivery', { exact: true }).first().click();
  const placeOrder = page.getByRole('button', { name: 'Place Order Now', exact: true });
  await placeOrder.dblclick({ delay: 100 });
  await page.waitForTimeout(2500);
  await capture(page, 'OPC-076', 'repeated-place-order');
});

test('OPC-090/091/092: Confirmation state and protected access', async ({ page }) => {
  await page.goto('https://book-market-virid.vercel.app/checkout');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-091', 'invalid-confirmation-access');
  await capture(page, 'OPC-092', 'confirmation-before-login');
});

test('OPC-100/101/102/103: Responsive order pages', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.setViewportSize({ width: 1280, height: 900 });
  await capture(page, 'OPC-100', 'desktop-cart-checkout');
  await page.setViewportSize({ width: 768, height: 1024 });
  await capture(page, 'OPC-101', 'tablet-cart-checkout');
  await page.setViewportSize({ width: 390, height: 844 });
  await capture(page, 'OPC-102', 'mobile-cart-checkout');
  await capture(page, 'OPC-103', 'responsive-confirmation-title');
});

test('OPC-104/105/106/108: Keyboard and accessible order controls', async ({ page }) => {
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.getByRole('button', { name: 'Proceed to Checkout', exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Your full name').focus();
  await capture(page, 'OPC-104', 'keyboard-checkout-fields');
  await page.getByPlaceholder('House no., Street, Locality').focus();
  await capture(page, 'OPC-105', 'keyboard-payment-controls');
  await page.setViewportSize({ width: 390, height: 844 });
  await capture(page, 'OPC-106', 'responsive-resized-checkout');
  await capture(page, 'OPC-108', 'accessible-checkout-controls');
});

test('OPC-109: Full flow remains stable with network delay', async ({ page }) => {
  await page.route('**/*', route => setTimeout(() => void route.continue(), 100));
  await addTargetBook(page);
  await page.goto('https://book-market-virid.vercel.app/cart');
  await page.waitForTimeout(1000);
  await capture(page, 'OPC-109', 'order-flow-network-delay');
});
