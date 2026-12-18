# Second Year EEE Book - Test Scenarios and Test Cases

## 1. Document Details

- **Application:** BookMarket
- **Project:** PlaywrightAIBasedTesting
- **Application URL:** https://book-market-virid.vercel.app/login
- **Requirement:** [Second_Year_EEEBook.md](../SecondYearEEE/Second_Year_EEEBook.md)
- **Valid Username:** student@bookmarket.com
- **Valid Password:** password123
- **Target Book:** Electrical Machines-II
- **Target Category:** EEE
- **Target Year:** 2nd year

## 2. Test Scope

### Positive Checks

- Login with valid credentials.
- Navigate to EEE and apply the 2nd year filter.
- Add the target book to the cart.
- Open the cart and verify the target book title.
- Verify cart and session behavior after navigation and refresh.

### Negative Checks

- Invalid and empty login credentials.
- Direct access to protected pages without authentication.
- Invalid or unavailable category and year selections.
- Missing or unavailable target book.
- Add action behavior for duplicate or unavailable cart items.
- Cart navigation and title verification with empty or unexpected cart content.

## 3. Test Scenarios

| Scenario ID | Scenario Description | Type |
|---|---|---|
| SEE-01 | Login page and credential validation | Positive/Negative |
| SEE-02 | Successful login and dashboard navigation | Positive |
| SEE-03 | EEE category navigation | Positive/Negative |
| SEE-04 | 2nd year radio-button filtering | Positive/Negative |
| SEE-05 | Electrical Machines-II book availability | Positive/Negative |
| SEE-06 | Add Electrical Machines-II to the cart | Positive/Negative |
| SEE-07 | Cart navigation | Positive/Negative |
| SEE-08 | Cart title verification | Positive/Negative |
| SEE-09 | Session, refresh, and browser-navigation behavior | Positive/Negative |
| SEE-10 | UI, accessibility, and responsive behavior | Positive/Negative |
| SEE-11 | Application error and stability behavior | Negative |

## 4. Detailed Test Cases

### SEE-01: Login Page and Credential Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-001 | Open the application URL. | https://book-market-virid.vercel.app/login | Login page loads successfully and without application or browser errors. |
| SEC-002 | Enter valid username and password, then select Sign In. | student@bookmarket.com / password123 | Login succeeds and the user is redirected to the application dashboard or home page. |
| SEC-003 | Leave username and password empty and select Sign In. | Empty / Empty | Login is prevented and required-field validation is shown. |
| SEC-004 | Enter a valid password without a username and select Sign In. | Empty / password123 | Login is prevented and username validation is shown. |
| SEC-005 | Enter a valid username without a password and select Sign In. | student@bookmarket.com / Empty | Login is prevented and password validation is shown. |
| SEC-006 | Enter an unregistered username and valid-format password. | unknown@bookmarket.com / password123 | Login fails and an authentication error is shown. |
| SEC-007 | Enter the valid username with an incorrect password. | student@bookmarket.com / wrongpassword | Login fails and the login page remains displayed. |
| SEC-008 | Enter both invalid username and password. | unknown@bookmarket.com / wrongpassword | Login fails securely with no unauthorized access. |
| SEC-009 | Enter spaces in both login fields and select Sign In. | Spaces / Spaces | Login is prevented and whitespace-only values are not accepted. |
| SEC-010 | Enter a username with invalid email format and valid password. | student / password123 | Login is prevented or format validation is displayed. |
| SEC-011 | Enter a valid username and a one-character password. | student@bookmarket.com / x | Login fails and no access is granted. |
| SEC-012 | Enter SQL-like text in username and password fields. | `' OR 1=1 --` / `' OR 1=1 --` | Login fails and no SQL or authentication bypass occurs. |
| SEC-013 | Enter script-like text in the login fields. | `<script>alert(1)</script>` | Login fails and no script is executed or rendered as HTML. |

### SEE-02: Successful Login and Dashboard Navigation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-014 | Login with valid credentials. | student@bookmarket.com / password123 | Authenticated dashboard or home page is displayed. |
| SEC-015 | Verify the login page is no longer displayed after successful login. | Valid credentials | Login form is replaced by authenticated application content. |
| SEC-016 | Verify the browser URL after successful login. | Valid credentials | URL is an authenticated route and no longer remains on `/login`. |
| SEC-017 | Verify the protected application navigation is visible after login. | Valid credentials | EEE left-panel navigation and Cart top-right control are visible. |

### SEE-03: EEE Category Navigation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-018 | Login, then select **EEE** in the left panel. | Valid credentials / EEE | EEE books are displayed and the EEE category is selected. |
| SEC-019 | Select EEE more than once. | EEE | Category state remains stable and duplicate pages or records are not created. |
| SEC-020 | Attempt to select an unavailable category. | Invalid category name | No incorrect category or invalid books are displayed; the application handles it safely. |
| SEC-021 | Navigate away from EEE and return to EEE. | EEE | EEE content loads consistently and the previous valid selection state is clear or retained according to application behavior. |
| SEC-022 | Reload the page while EEE is selected. | EEE | The application remains stable and EEE or a documented default category is displayed consistently. |
| SEC-023 | Open the EEE page directly before login. | `/EEE` or protected category route | User is denied access or redirected to login. |

### SEE-04: 2nd Year Radio-Button Filtering

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-024 | Login, select EEE, then select **2nd year**. | Valid credentials / EEE / 2nd year | 2nd year is selected and only EEE second-year books are displayed. |
| SEC-025 | Select 2nd year radio button and verify its checked state. | 2nd year | Only 2nd year is selected and its radio button is checked. |
| SEC-026 | Select 1st year, then change the selection to 2nd year. | 1st year / 2nd year | 2nd year replaces 1st year and the displayed book list updates. |
| SEC-027 | Select 2nd year, then select 3rd year or another available year. | 2nd year / 3rd year | Only the newly selected year is active and the book list changes accordingly. |
| SEC-028 | Apply 2nd year filter twice. | 2nd year | No duplicate records or filter errors occur. |
| SEC-029 | Attempt to select an unavailable year value. | Invalid year | The application does not display a false year match or corrupt the filter state. |
| SEC-030 | Clear or reset the category and year filters. | EEE / 2nd year | The application returns to the documented default state without stale 2nd year records. |
| SEC-031 | Reload after selecting 2nd year. | 2nd year | Filter state is retained or reset consistently with application behavior and content remains valid. |

### SEE-05: Electrical Machines-II Book Availability

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-032 | Select EEE and 2nd year, then locate **Electrical Machines-II**. | EEE / 2nd year | Electrical Machines-II is visible exactly once in the second-year EEE list. |
| SEC-033 | Verify the displayed title text. | Electrical Machines-II | The title exactly matches `Electrical Machines-II`, without truncation or unexpected characters. |
| SEC-034 | Verify the Add button for Electrical Machines-II. | Target book | Add button is visible and enabled. |
| SEC-035 | Search or filter for Electrical Machines-II. | Electrical Machines-II | The book appears only in valid matching results. |
| SEC-036 | Temporarily make the target book unavailable through test setup or application data. | Unavailable target book | The book is absent or marked unavailable and no enabled Add action is presented. |
| SEC-037 | Add a book with a missing title. | Missing title book record | The application does not display a blank or incorrect title or crash. |
| SEC-038 | Add a book with a title similar to Electrical Machines-II. | Electrical Machines-I or similarly named book | The target book selection remains based on the exact title and category. |

### SEE-06: Add Electrical Machines-II to the Cart

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-039 | Select Add for Electrical Machines-II. | Electrical Machines-II | The book is added to the cart and a cart update is indicated. |
| SEC-040 | Verify the cart count after adding the book. | Target book | Cart count increases by one or reflects a valid quantity, based on application behavior. |
| SEC-041 | Select Add twice quickly. | Electrical Machines-II | Duplicate cart entries are prevented or quantity is updated consistently without application error. |
| SEC-042 | Add the target book, then refresh before opening the cart. | Target book | The cart state remains consistent and the target book is retained or the application documents an intentional reset. |
| SEC-043 | Add another book, then add Electrical Machines-II. | Other book / Target book | Both books are maintained in the cart and each title is shown correctly. |
| SEC-044 | Attempt to add Electrical Machines-II after its availability is disabled. | Target book unavailable | Add is prevented and a clear unavailable/out-of-stock message is displayed if applicable. |
| SEC-045 | Trigger Add when network connectivity is unavailable. | Target book / Offline | The application does not falsely confirm success or corrupt cart state; an appropriate error is shown. |
| SEC-046 | Select Add repeatedly while a request is in progress. | Target book | Duplicate submissions do not create duplicates or application errors. |
| SEC-047 | Add the book and then log out. | Target book | Cart state follows the configured session behavior and does not expose another user's cart. |
| SEC-048 | Add the target book in a new browser session. | Target book / New session | Cart starts empty or follows the documented authenticated-cart behavior. |

### SEE-07: Cart Navigation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-049 | Add Electrical Machines-II, then select Cart in the top-right panel. | Target book | Cart page opens successfully. |
| SEC-050 | Verify Cart is visible and enabled after login. | Authenticated session | The Cart control is visible and selectable. |
| SEC-051 | Select Cart before adding a book. | Empty cart | Cart page opens and clearly shows that no items have been added or shows the documented empty state. |
| SEC-052 | Open Cart directly by URL without login. | Protected cart route | User is redirected to login or denied cart access. |
| SEC-053 | Open Cart, then use browser Back. | Cart state | Browser navigation is stable and application state is preserved or cleared according to intended behavior. |
| SEC-054 | Open Cart, then refresh the page. | Cart state | The cart remains valid and no duplicate or missing target item occurs unexpectedly. |
| SEC-055 | Navigate away from Cart and return using the Cart control. | Target book | Cart page opens with the target item retained. |
| SEC-056 | Open Cart in a second browser tab. | Active session | Cart behavior is consistent across tabs according to session and application rules. |

### SEE-08: Cart Title Verification

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-057 | Open Cart after adding Electrical Machines-II and read the item title. | Electrical Machines-II | The cart displays `Electrical Machines-II` as the title. |
| SEC-058 | Verify the title is complete and not truncated. | Target title | Full title `Electrical Machines-II` is visible. |
| SEC-059 | Verify no incorrect book title is displayed for the target cart item. | Cart with target book | An unrelated title is not shown in place of Electrical Machines-II. |
| SEC-060 | Add multiple books and verify the target title in the cart. | Target and other books | Electrical Machines-II is displayed with the correct item and quantity. |
| SEC-061 | Remove another book while target remains in the cart. | Target and other books | Electrical Machines-II remains in the cart with its title unchanged. |
| SEC-062 | Remove Electrical Machines-II from the cart. | Target book | Target title is removed and the cart updates correctly. |
| SEC-063 | Open an empty cart after removing the target book. | Empty cart | Cart does not display stale `Electrical Machines-II` text. |
| SEC-064 | Verify cart title after browser refresh. | Target book | Electrical Machines-II remains displayed or disappears consistently with documented persistence behavior. |

### SEE-09: Session, Refresh, and Browser-Navigation Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-065 | Login, add the target book, refresh, and open Cart. | Valid session / Target book | Target book is retained or cart behavior matches the documented session policy. |
| SEC-066 | Log out after adding the target book and then log in again. | Valid credentials | Cart state follows the authenticated user's configured persistence behavior and does not expose another user's cart. |
| SEC-067 | Use browser Back after navigating to Cart. | Cart page | Protected state and list remain stable without stale or unauthorized content. |
| SEC-068 | Login successfully and then open the login URL in another tab. | Active session | Application redirects consistently or shows the authenticated state according to intended behavior. |
| SEC-069 | Keep the session idle until timeout, then open Cart. | Expired session | User is redirected to login or protected access is denied. |
| SEC-070 | Copy and open the cart URL after logout. | `/cart` or protected route | Cart is denied and login is required. |

### SEE-10: UI, Accessibility, and Responsive Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-071 | Open EEE and 2nd year content at desktop resolution. | Desktop viewport | Category, radio button, book title, and Add button are visible and usable. |
| SEC-072 | Open EEE and 2nd year content at tablet resolution. | Tablet viewport | Layout adapts without overlapping or inaccessible controls. |
| SEC-073 | Open EEE and 2nd year content at mobile resolution. | Mobile viewport | Left panel and controls remain usable through the responsive design. |
| SEC-074 | Open Cart at desktop, tablet, and mobile resolutions. | Responsive viewports | Electrical Machines-II title remains readable and no controls are obscured. |
| SEC-075 | Navigate from EEE to 2nd year using the keyboard. | Keyboard input | Controls are reachable in logical order and the radio button can be selected. |
| SEC-076 | Navigate to Add and Cart using the keyboard. | Keyboard input | Controls receive visible focus and can be activated. |
| SEC-077 | Resize the browser after applying filters or opening Cart. | Responsive viewports | Layout adjusts and title/filter state remain correct. |
| SEC-078 | Test at 200% browser zoom. | 200% zoom | Content remains readable and controls remain operable. |
| SEC-079 | Verify accessible names and labels for EEE, 2nd year, Add, and Cart. | UI controls | Controls have meaningful accessible names or labels. |

### SEE-11: Application Error and Stability Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| SEC-080 | Apply the 2nd year filter while category data is temporarily unavailable. | EEE / 2nd year | Application shows a clear loading or error state and no crash or false book result occurs. |
| SEC-081 | Add the target book while the cart service returns an error. | Target book / API error | A clear failure message is shown and the cart is not falsely updated. |
| SEC-082 | Open Cart when cart data is temporarily unavailable. | Cart service error | Application shows a clear error or retry state without displaying incorrect titles. |
| SEC-083 | Complete all steps after a network delay. | Valid data / Delayed response | User receives appropriate loading feedback and final state remains correct. |
| SEC-084 | Complete all steps repeatedly. | Valid credentials and target book | Application remains stable and cart/title behavior is consistent. |

## 5. Entry and Exit Criteria

### Entry Criteria

- The application and login page are available.
- Valid test credentials are active.
- The EEE category and 2nd year option are available.
- Electrical Machines-II exists in the second-year EEE book list.
- A Playwright-compatible browser is available.

### Exit Criteria

- All priority positive and negative cases are executed.
- The target book is added successfully.
- The Cart page displays the exact title `Electrical Machines-II`.
- No defect prevents login, filtering, adding, or cart navigation.
- Unauthorized access and invalid input fail safely.

## 6. Priority Classification

| Priority | Test Cases |
|---|---|
| High | SEC-001 to SEC-018, SEC-024 to SEC-025, SEC-032 to SEC-034, SEC-039 to SEC-040, SEC-049, SEC-057 to SEC-059, SEC-065, SEC-070 |
| Medium | SEC-019 to SEC-023, SEC-026 to SEC-031, SEC-035 to SEC-038, SEC-041 to SEC-048, SEC-050 to SEC-056, SEC-060 to SEC-064, SEC-066 to SEC-069, SEC-080 to SEC-084 |
| Low | SEC-071 to SEC-079 |
