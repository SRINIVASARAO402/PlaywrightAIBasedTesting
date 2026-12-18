# Login Test Scenarios and Test Cases

## 1. Document Details

- **Application:** BookMarket
- **Project:** PlaywrightAIBasedTesting
- **Application URL:** https://book-market-virid.vercel.app/login
- **Requirement:** A registered user can log in successfully and is redirected to the application home/dashboard page.
- **Valid Username:** student@bookmarket.com
- **Valid Password:** password123
- **Login Page Title:** Login - Book Market
- **Dashboard Page Title:** Dashboard - Book Market

## 2. Test Scope

### Positive Checks

- Successful login with valid credentials.
- Successful login using keyboard and Sign In button.
- Email address and password field behavior.
- Successful redirect and dashboard title verification.
- Session persistence after a successful login.

### Negative Checks

- Empty username and password.
- Empty username with a valid password.
- Empty password with a valid username.
- Invalid username and password formats.
- Unregistered username.
- Incorrect password.
- Case, whitespace, and special-character variations.
- Multiple login attempts.
- Direct navigation, back navigation, refresh, and logout behavior.
- Security-related and injection inputs.

## 3. General Preconditions

1. The BookMarket application is available.
2. The test environment supports the Playwright browser.
3. The valid test account exists.
4. The login page is accessible.
5. The browser starts in a logged-out state.

## 4. Test Scenarios

| Scenario ID | Scenario Description | Type |
|---|---|---|
| LTS-01 | Open and verify the login page. | Positive |
| LTS-02 | Login with valid username and password. | Positive |
| LTS-03 | Submit login using keyboard controls. | Positive |
| LTS-04 | Verify field-level validation. | Positive/Negative |
| LTS-05 | Verify invalid credentials behavior. | Negative |
| LTS-06 | Verify username format validation. | Negative |
| LTS-07 | Verify password validation. | Negative |
| LTS-08 | Verify whitespace and case handling. | Negative |
| LTS-09 | Verify login security behavior. | Negative |
| LTS-10 | Verify login state and navigation behavior. | Positive/Negative |
| LTS-11 | Verify repeated login attempts and session behavior. | Positive/Negative |
| LTS-12 | Verify responsive behavior. | Positive |
| LTS-13 | Verify login accessibility behavior. | Positive |

## 5. Detailed Test Cases

### LTS-01: Login Page Verification

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-001 | Open the application login URL. | https://book-market-virid.vercel.app/login | Login page loads successfully without server or browser errors. |
| LTC-002 | Read the browser page title. | None | Title is `Login - Book Market`. |
| LTC-003 | Verify the Email address field. | None | Email address field is visible, enabled, and accepts text input. |
| LTC-004 | Verify the Password field. | None | Password field is visible, enabled, and masks entered characters. |
| LTC-005 | Verify the Sign In button. | None | Sign In button is visible and enabled. |
| LTC-006 | Verify static demo credentials. | student@bookmarket.com / password123 | Demo credentials are displayed correctly. |

### LTS-02: Successful Login

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-007 | Enter valid email, valid password, and select Sign In. | student@bookmarket.com / password123 | Login succeeds and the user is redirected to the dashboard. |
| LTC-008 | Verify the dashboard URL after successful login. | Valid credentials | URL is `/dashboard` or the application's configured home route. |
| LTC-009 | Verify the dashboard browser title after successful login. | Valid credentials | Title is `Dashboard - Book Market`. |
| LTC-010 | Verify logged-in page content. | Valid credentials | Home/dashboard content is visible and login form is not displayed. |
| LTC-011 | Login again after logout. | Valid credentials | Login succeeds again and dashboard is displayed. |
| LTC-012 | Login using an email with the same valid content in lowercase. | student@bookmarket.com / password123 | Login succeeds if the application supports case-insensitive email handling. |

### LTS-03: Keyboard and Control Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-013 | Enter valid credentials and press Enter from the Password field. | Valid credentials | Login succeeds and dashboard is displayed. |
| LTC-014 | Enter valid credentials and press Tab until Sign In is focused, then press Enter. | Valid credentials | Sign In is keyboard reachable and login succeeds. |
| LTC-015 | Use Tab navigation from the page to reach the Email address field. | None | Keyboard focus moves to the next interactive control in logical order. |
| LTC-016 | Select the Show password control. | password123 | Password is temporarily visible and hidden again when toggled. |

### LTS-04: Required Field Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-017 | Leave both fields empty and select Sign In. | Empty / Empty | Login is prevented and required-field validation is shown. |
| LTC-018 | Enter password only and select Sign In. | Empty / password123 | Login is prevented and Email address is marked as required or invalid. |
| LTC-019 | Enter email only and select Sign In. | student@bookmarket.com / Empty | Login is prevented and Password is marked as required or invalid. |
| LTC-020 | Enter spaces in both fields and select Sign In. | Spaces / Spaces | Login is prevented; whitespace-only values are not accepted. |
| LTC-021 | Enter spaces in Email address only and valid password. | Spaces / password123 | Login is prevented and Email address validation is shown. |
| LTC-022 | Enter valid email and spaces in Password only. | student@bookmarket.com / Spaces | Login is prevented and Password validation is shown. |

### LTS-05: Invalid Credentials

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-023 | Enter an unregistered email and valid-format password. | unknown@bookmarket.com / password123 | Login fails with a clear authentication error. |
| LTC-024 | Enter valid username and incorrect password. | student@bookmarket.com / wrongpassword | Login fails and the user remains on the login page. |
| LTC-025 | Enter invalid username and incorrect password. | unknown@bookmarket.com / wrongpassword | Login fails with a generic, secure authentication error. |
| LTC-026 | Enter valid username with password differing only by case. | student@bookmarket.com / Password123 | Login fails. |
| LTC-027 | Enter valid username with an extra character in password. | student@bookmarket.com / password1234 | Login fails. |
| LTC-028 | Enter valid password with an extra character in username. | student1@bookmarket.com / password123 | Login fails. |
| LTC-029 | Submit valid credentials repeatedly with incorrect password between attempts. | Valid / Invalid mix | Login remains secure and no unintended access is granted. |
| LTC-030 | Submit valid credentials after a failed login attempt. | Valid credentials | Login succeeds because a prior failure does not corrupt session or form state. |

### LTS-06: Username Format Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-031 | Enter a username without an at sign. | student | Login fails or format validation is displayed. |
| LTC-032 | Enter a username without a domain. | student@ | Login fails or format validation is displayed. |
| LTC-033 | Enter a username without a local part. | @bookmarket.com | Login fails or format validation is displayed. |
| LTC-034 | Enter a username with invalid characters. | student#$@bookmarket.com | Login fails or format validation is displayed. |
| LTC-035 | Enter a username containing two at signs. | student@@bookmarket.com | Login fails or format validation is displayed. |
| LTC-036 | Enter a username with trailing spaces. | student@bookmarket.com + space | Login fails or is trimmed consistently without changing the account identity. |
| LTC-037 | Enter a username with leading spaces. | Space + student@bookmarket.com | Login fails or is trimmed consistently without changing the account identity. |

### LTS-07: Password Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-038 | Enter valid username and a one-character password. | student@bookmarket.com / x | Login fails and no access is granted. |
| LTC-039 | Enter valid username and an extremely long password. | Valid username / repeated characters | Login fails safely or is limited without application failure. |
| LTC-040 | Enter valid username and a Unicode password. | Valid username / password123文字 | Login fails and no access is granted. |
| LTC-041 | Enter valid username and password containing only spaces. | Valid username / Spaces | Login fails and password validation is shown if applicable. |
| LTC-042 | Enter valid username and password containing special characters instead of valid password. | Valid username / @#$% | Login fails and no access is granted. |

### LTS-08: Whitespace and Case Handling

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-043 | Enter valid credentials with uppercase email letters. | STUDENT@BOOKMARKET.COM / password123 | Behavior is consistent with documented email case rules; login succeeds if email is case-insensitive. |
| LTC-044 | Enter valid password with uppercase characters. | student@bookmarket.com / PASSWORD123 | Login fails because password is case-sensitive. |
| LTC-045 | Enter valid credentials with a space after email. | student@bookmarket.com + space | Application trims consistently or prevents login securely; behavior is consistent across attempts. |
| LTC-046 | Enter valid credentials with a space after password. | password123 + space | Login fails because password must match exactly unless documented trimming applies. |
| LTC-047 | Enter valid credentials with newline characters. | Credentials containing newline | Login fails safely or input is sanitized consistently. |

### LTS-09: Security and Injection Checks

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-048 | Enter SQL-like text in both fields and submit. | `' OR 1=1 --` / `' OR 1=1 --` | Login fails; query parameters are safely handled. |
| LTC-049 | Enter script-like text in both fields and submit. | `<script>alert(1)</script>` / text | Login fails; script is not executed or rendered as HTML. |
| LTC-050 | Enter HTML-like text in the username field. | `<b>student</b>` | Login fails and HTML is not interpreted. |
| LTC-051 | Submit credentials with browser developer tools disabled. | Valid credentials | Normal login behavior remains available. |
| LTC-052 | Inspect network traffic after failed login. | Invalid credentials | Password is not exposed in logs or displayed as plain text. |
| LTC-053 | Inspect network traffic after successful login. | Valid credentials | Password is transmitted securely using HTTPS and is not returned in dashboard responses. |
| LTC-054 | Attempt direct logout through browser controls or session state. | Active session | User is logged out and cannot access protected dashboard resources without re-authentication. |

### LTS-10: Navigation and State Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-055 | Refresh the login page. | No active session | Login form remains visible with no unintended authentication. |
| LTC-056 | Login successfully, then refresh the dashboard. | Valid credentials | Session remains valid and dashboard remains accessible if session has not expired. |
| LTC-057 | Login successfully, then use browser Back. | Valid credentials | Application does not expose stale or unauthenticated login state inconsistently. |
| LTC-058 | Open `/dashboard` directly without login. | No session | User is redirected to login or access is denied. |
| LTC-059 | Open the login URL while already authenticated. | Active session | Application redirects to dashboard or displays the authenticated state according to its intended behavior. |
| LTC-060 | Login successfully, then open the login URL in another tab. | Active session | Behavior is consistent and the authenticated session is preserved. |
| LTC-061 | Logout and use browser Back. | Ended session | Protected dashboard content is not restored; login is required again. |
| LTC-062 | Copy and open the dashboard URL after logout. | `/dashboard` | Protected content is denied and login is required. |

### LTS-11: Repeated Attempts and Session Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-063 | Submit the Sign In action multiple times quickly. | Valid credentials | Duplicate sessions or duplicate submissions do not cause application errors or unintended navigation loops. |
| LTC-064 | Submit invalid credentials several times quickly. | Repeated invalid credentials | Application remains stable and responds consistently. |
| LTC-065 | Login successfully in multiple browser tabs. | Valid credentials | Session remains consistent across tabs. |
| LTC-066 | Logout from one tab while another tab is open. | Active session in two tabs | Protected data cannot remain authenticated after the session is ended, subject to application synchronization behavior. |
| LTC-067 | Leave the session idle until configured timeout. | Active session | Session expires according to policy and protected access requires re-login. |
| LTC-068 | Close and reopen the browser. | Session cookies | Behavior matches configured session persistence: remembered or logged-out session is clear. |

### LTS-12: Browser and Responsive Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-069 | Open the login page on desktop resolution. | Desktop viewport | Page title, fields, and Sign In button are visible and usable. |
| LTC-070 | Open the login page on tablet resolution. | Tablet viewport | Layout adapts without overlapping or inaccessible controls. |
| LTC-071 | Open the login page on mobile resolution. | Mobile viewport | Layout adapts and login controls remain usable. |
| LTC-072 | Open the login page in a supported alternate browser. | Chrome/Edge/Firefox, if available | Login behavior is consistent. |
| LTC-073 | Rotate a mobile device or resize the browser. | Responsive viewports | Page layout adjusts without losing entered values or control state unexpectedly. |

### LTS-13: Accessibility and Usability

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| LTC-074 | Check labels for Email address and Password. | None | Fields have accessible names and labels. |
| LTC-075 | Navigate controls using the keyboard only. | None | Email, Password, Show password, and Sign In controls are reachable. |
| LTC-076 | Trigger browser validation for invalid fields. | Invalid or empty values | Validation message is understandable and associated with the relevant field. |
| LTC-077 | Test login page at 200% browser zoom. | 200% zoom | Content remains readable and controls remain usable. |
| LTC-078 | Verify keyboard focus visibility. | Keyboard navigation | Focus indicator is visible on interactive controls. |

## 6. Entry and Exit Criteria

### Entry Criteria

- The application and login page are available.
- Valid test credentials are active.
- Test data and browser environments are prepared.

### Exit Criteria

- All priority test cases are executed.
- No open defect prevents valid login or dashboard navigation.
- The login page and dashboard title checks pass.
- Negative cases fail safely without granting unauthorized access.

## 7. Priority Classification

| Priority | Test Cases |
|---|---|
| High | LTC-001 to LTC-011, LTC-017 to LTC-030, LTC-055 to LTC-062 |
| Medium | LTC-012 to LTC-16, LTC-031 to LTC-054, LTC-063 to LTC-068 |
| Low | LTC-069 to LTC-078 |
