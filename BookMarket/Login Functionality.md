# Login Functionality - Requirement Document

## Application Information

- **Application URL:** https://book-market-virid.vercel.app/login
- **Project:** PlaywrightAIBasedTesting
- **Feature:** Login functionality on the application home page

## Test Credentials

- **Username / Email:** student@bookmarket.com
- **Password:** password123

## Objective

Verify that a registered user can log in successfully and is redirected to the application home/dashboard page.

## Pre-conditions

- The Book Market application is available.
- The test user exists with the credentials listed above.
- A compatible Playwright browser is available.

## Test Steps

1. Open https://book-market-virid.vercel.app/login.
2. Verify the login page title is `Login - Book Market`.
3. Enter `student@bookmarket.com` in the Email address field.
4. Enter `password123` in the Password field.
5. Select the Sign In button.
6. Wait for login processing and page navigation to complete.
7. Verify the resulting home/dashboard page title.

## Expected Result

- The login credentials are accepted.
- The user is redirected to the application dashboard.
- The dashboard page title is `Dashboard - Book Market`.
- The browser URL does not remain on the login page after successful authentication.

## Title Verification

| Page | Browser Title |
|---|---|
| Login page | `Login - Book Market` |
| Home/Dashboard after successful login | `Dashboard - Book Market` |

## Verification Status

- Login page loaded successfully.
- Login with the provided credentials was successful.
- The resulting page was `/dashboard`.
- The verified page title was `Dashboard - Book Market`.
