# Order Placed - Test Scenarios and Test Cases

## 1. Document Details

- **Application:** BookMarket
- **Project:** PlaywrightAIBasedTesting
- **Application URL:** https://book-market-virid.vercel.app/login
- **Requirement:** [Order_Placed.md](../OrderSumary/Order_Placed.md)
- **Valid Username:** student@bookmarket.com
- **Valid Password:** password123
- **Target Book:** Electrical Machines-II
- **Target Category:** EEE
- **Target Year:** 2nd year
- **Coupon:** FLAT50
- **Payment Method:** Cash on Delivery

## 2. Checkout Test Data

| Field | Test Value |
|---|---|
| Full Name | Srinivas |
| Street Address | Road no 5, Temple street, Hyderabad |
| Pincode | 500090 |
| Phone | 9876543211 |

## 3. Test Scope

### Positive Checks

- Successful login with valid credentials.
- EEE category and 2nd year filter navigation.
- Add Electrical Machines-II to the cart.
- Open the cart and verify the book title.
- Apply FLAT50 and verify the discount.
- Proceed to checkout and enter valid delivery details.
- Continue to payment and select Cash on Delivery.
- Place the order and verify the confirmation title/page.
- Verify order state after refresh, browser navigation, and repeated access.

### Negative Checks

- Invalid or empty login credentials.
- Unavailable EEE, year, or target-book data.
- Add failures, duplicate additions, and unavailable cart items.
- Invalid, expired, duplicate, or unavailable FLAT50 coupon states.
- Empty cart checkout attempts.
- Missing and invalid checkout fields.
- Missing phone, pincode, or street-address values.
- Invalid payment selection and unavailable Cash on Delivery.
- Duplicate order submission and order-placement service failures.
- Unauthorized direct access to cart, checkout, payment, or order-confirmation pages.

## 4. Test Scenarios

| Scenario ID | Scenario Description | Type |
|---|---|---|
| OP-01 | Login page and credential validation | Positive/Negative |
| OP-02 | EEE and 2nd year navigation | Positive/Negative |
| OP-03 | Electrical Machines-II availability and add action | Positive/Negative |
| OP-04 | Cart navigation and cart content | Positive/Negative |
| OP-05 | FLAT50 coupon application | Positive/Negative |
| OP-06 | Proceed to checkout navigation | Positive/Negative |
| OP-07 | Checkout field validation | Positive/Negative |
| OP-08 | Continue to payment and payment selection | Positive/Negative |
| OP-09 | Place order submission | Positive/Negative |
| OP-10 | Order confirmation title verification | Positive/Negative |
| OP-11 | Session, refresh, and browser-navigation behavior | Positive/Negative |
| OP-12 | UI, accessibility, and responsive behavior | Positive/Negative |
| OP-13 | API, network, and application stability | Negative |

## 5. Detailed Test Cases

### OP-01: Login Page and Credential Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-001 | Open the application URL. | https://book-market-virid.vercel.app/login | Login page loads successfully. |
| OPC-002 | Enter valid username and password, then select Sign In. | student@bookmarket.com / password123 | Login succeeds and the dashboard is displayed. |
| OPC-003 | Leave username and password empty and submit. | Empty / Empty | Login is prevented and required fields are validated. |
| OPC-004 | Enter password only and submit. | Empty / password123 | Login is prevented and username validation is shown. |
| OPC-005 | Enter username only and submit. | student@bookmarket.com / Empty | Login is prevented and password validation is shown. |
| OPC-006 | Enter an unregistered username and valid-format password. | unknown@bookmarket.com / password123 | Login fails securely and no protected page is opened. |
| OPC-007 | Enter the valid username and an incorrect password. | student@bookmarket.com / wrongpassword | Login fails and the user remains unauthenticated. |
| OPC-008 | Enter a username with invalid format and valid password. | student / password123 | Login is prevented or format validation is displayed. |
| OPC-009 | Submit spaces in both login fields. | Spaces / Spaces | Login is prevented and whitespace values are rejected or sanitized. |
| OPC-010 | Submit SQL-like credentials. | `' OR 1=1 --` / `' OR 1=1 --` | Login fails and no authentication bypass occurs. |
| OPC-011 | Submit script-like credentials. | `<script>alert(1)</script>` / password123 | Login fails and no script is executed or rendered. |

### OP-02: EEE and 2nd Year Navigation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-012 | Login and select EEE in the left panel. | Valid credentials / EEE | EEE books are displayed. |
| OPC-013 | Select the 2nd year radio button after EEE. | EEE / 2nd year | Second-year EEE books are displayed. |
| OPC-014 | Verify that 2nd year is the only selected year. | 2nd year | 2nd year radio is checked and another year is unchecked. |
| OPC-015 | Change from 1st year to 2nd year. | 1st year / 2nd year | The list updates to second-year books. |
| OPC-016 | Change from 2nd year to 3rd year. | 2nd year / 3rd year | Second-year results are replaced by third-year results. |
| OPC-017 | Select EEE more than once. | EEE | Navigation remains stable and records are not duplicated. |
| OPC-018 | Reload after selecting EEE and 2nd year. | EEE / 2nd year | State remains consistent or resets according to application behavior. |
| OPC-019 | Attempt direct protected category access before login. | EEE protected route | User is denied or redirected to login. |

### OP-03: Electrical Machines-II Availability and Add Action

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-020 | Select EEE and 2nd year, then locate Electrical Machines-II. | EEE / 2nd year | Electrical Machines-II is visible in the second-year list. |
| OPC-021 | Verify the target title and Add button. | Electrical Machines-II | Exact title is visible and Add is enabled. |
| OPC-022 | Select Add for Electrical Machines-II. | Target book | The book is added and cart state/count updates. |
| OPC-023 | Select Add twice quickly. | Target book | Duplicate entry is prevented or quantity is updated consistently. |
| OPC-024 | Add the target book and refresh the page. | Target book | Cart state remains consistent or follows documented persistence behavior. |
| OPC-025 | Add another book and then Electrical Machines-II. | Other book / Target book | Both items remain in the cart with correct titles. |
| OPC-026 | Attempt to add a target book marked unavailable. | Unavailable target book | Add is prevented and an unavailable message is shown if applicable. |
| OPC-027 | Select Add while the network is unavailable. | Target book / Offline | No false success is shown and an appropriate error is provided. |
| OPC-028 | Verify a similar but incorrect title is not selected. | Electrical Machines-I | Electrical Machines-I is not substituted for the target title. |
| OPC-029 | Attempt to add Electrical Machines-II after logout. | Target book / No session | Cart modification is denied or requires re-login. |

### OP-04: Cart Navigation and Cart Content

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-030 | Select Cart after adding the target book. | Target book | Cart page opens and displays Electrical Machines-II. |
| OPC-031 | Verify the top-right Cart control after login. | Authenticated session | Cart control is visible and enabled. |
| OPC-032 | Open Cart with no items in the cart. | Empty cart | Empty-cart state is shown and checkout is unavailable or blocked. |
| OPC-033 | Open Cart by direct URL before login. | Protected cart route | User is redirected to login or denied access. |
| OPC-034 | Refresh the Cart page. | Target cart item | Cart remains stable and target item is not duplicated unexpectedly. |
| OPC-035 | Navigate from Cart to a book page and return. | Target cart item | Cart state is preserved according to application behavior. |
| OPC-036 | Open Cart in a second browser tab. | Active session | Cart state is consistent across tabs. |
| OPC-037 | Remove Electrical Machines-II from the cart. | Target item | Target item is removed and empty-cart behavior is shown when appropriate. |

### OP-05: FLAT50 Coupon Application

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-038 | Open the cart and select FLAT50 from the right side. | FLAT50 | FLAT50 coupon is selectable. |
| OPC-039 | Select Apply after selecting FLAT50. | FLAT50 | Coupon applies and the discount/order total updates. |
| OPC-040 | Apply FLAT50 twice. | FLAT50 | Discount is applied once or the duplicate application is rejected consistently. |
| OPC-041 | Apply FLAT50 to an empty cart. | Empty cart / FLAT50 | Coupon is blocked or a clear empty-cart/coupon error is shown. |
| OPC-042 | Enter an invalid coupon name. | INVALID50 | Invalid coupon is rejected and no discount is applied. |
| OPC-043 | Apply FLAT50 after the coupon is expired or unavailable. | Expired/unavailable coupon | Coupon is rejected with a clear message. |
| OPC-044 | Apply FLAT50, remove the cart item, then recheck totals. | FLAT50 / Empty cart | Discount is removed or no stale discount remains. |
| OPC-045 | Apply FLAT50 and refresh the Cart page. | FLAT50 | Coupon state persists consistently or resets according to application behavior. |
| OPC-046 | Apply FLAT50 while cart API fails. | FLAT50 / API error | No false discount is shown and a clear retry/error message is displayed. |

### OP-06: Proceed to Checkout Navigation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-047 | Apply FLAT50 and select Proceed to Checkout. | FLAT50 / Target cart item | Checkout page opens with the correct order summary. |
| OPC-048 | Select Proceed to Checkout with an empty cart. | Empty cart | Checkout is blocked and no order is created. |
| OPC-049 | Select Proceed to Checkout before coupon application. | Target cart item | Checkout proceeds without coupon or follows documented coupon rules. |
| OPC-050 | Open checkout by direct URL before login. | Protected checkout route | User is denied or redirected to login. |
| OPC-051 | Open checkout in a new session for another user. | Other authenticated user | Checkout does not expose the first user's cart or order details. |
| OPC-052 | Refresh the Checkout page. | Checkout state | Checkout data remains consistent or is safely restored/reset. |

### OP-07: Checkout Field Validation

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-053 | Submit all valid checkout details. | Srinivas / Road no 5, Temple street, Hyderabad / 500090 / 9876543211 | Checkout details are accepted. |
| OPC-054 | Leave all checkout fields empty and continue. | Empty values | Submission is blocked and required-field validation is shown. |
| OPC-055 | Leave Full Name empty and enter valid other fields. | Empty name | Full Name is marked required. |
| OPC-056 | Leave Street Address empty and enter valid other fields. | Empty address | Street Address is marked required. |
| OPC-057 | Leave Pincode empty and enter valid other fields. | Empty pincode | Pincode is marked required. |
| OPC-058 | Leave Phone empty and enter valid other fields. | Empty phone | Phone is marked required. |
| OPC-059 | Enter an invalid pincode format. | ABC123 | Pincode validation rejects or formats the value consistently. |
| OPC-060 | Enter a short or invalid phone number. | 12345 | Phone validation prevents continuation or displays an error. |
| OPC-061 | Enter a phone number containing letters or symbols. | 98765abc11 | Phone validation rejects or sanitizes invalid characters. |
| OPC-062 | Enter a very long street address. | Repeated address text | Address limits are enforced or text is handled safely without layout failure. |
| OPC-063 | Enter script-like text in checkout fields. | `<script>alert(1)</script>` | Script is not executed or rendered as HTML. |
| OPC-064 | Enter SQL-like text in checkout fields. | `' OR 1=1 --` | Input is handled safely and not used as a database bypass. |
| OPC-065 | Enter leading/trailing spaces in valid fields. | Valid values with spaces | Values are trimmed or handled consistently. |
| OPC-066 | Enter all valid values using keyboard navigation. | Valid checkout data | Fields accept input and Continue to Payment is keyboard reachable. |

### OP-08: Continue to Payment and Payment Selection

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-067 | Enter valid checkout details and select Continue to Payment. | Valid checkout data | Payment page or payment options are displayed. |
| OPC-068 | Select Cash on Delivery. | Cash on Delivery | COD is selected and visibly active. |
| OPC-069 | Continue to Payment without selecting a payment method. | No payment selection | Continuation is blocked or a validation message is shown. |
| OPC-070 | Select Cash on Delivery twice quickly. | COD | Payment selection remains consistent and no duplicate option state occurs. |
| OPC-071 | Temporarily make COD unavailable. | COD unavailable | COD is unavailable or a clear payment error is shown. |
| OPC-072 | Open payment by direct URL before checkout. | Protected payment route | User is redirected to checkout/login or access is denied. |
| OPC-073 | Refresh the Payment page after selecting COD. | COD selected | Selection persists or resets according to documented behavior. |
| OPC-074 | Press browser Back from the Payment page. | COD / Checkout state | Checkout state remains stable and no order is placed prematurely. |

### OP-09: Place Order Submission

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-075 | Select Place Order after valid checkout and COD selection. | Valid order data / COD | Order is submitted successfully and confirmation is displayed. |
| OPC-076 | Select Place Order twice quickly. | Valid order data / COD | Duplicate order submission is prevented or only one order is created. |
| OPC-077 | Place order while no payment method is selected. | Valid checkout / No payment | Submission is blocked with payment validation. |
| OPC-078 | Place order with an empty cart. | Empty cart / COD | Submission is blocked and no order is created. |
| OPC-079 | Place order with missing checkout data. | Missing required field / COD | Submission is blocked and the missing field is identified. |
| OPC-080 | Place order while the order API returns an error. | Valid data / API error | Order is not falsely confirmed and a retry/error message is shown. |
| OPC-081 | Place order while network connectivity is unavailable. | Valid data / Offline | Order status is not falsely successful and an appropriate error is shown. |
| OPC-082 | Place order after the session expires. | Expired session / COD | User is redirected to login or access is denied. |
| OPC-083 | Submit place-order action repeatedly during loading. | Valid data / COD | Request is prevented from duplicate execution and loading state remains stable. |
| OPC-084 | Place order for another authenticated user. | User session / Valid data | Order is created only for the current user and no cross-user data is exposed. |

### OP-10: Order Confirmation Title Verification

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-085 | Place an order and verify the confirmation page title. | Valid order / COD | Order confirmation page/title is visible and correct. |
| OPC-086 | Verify the target book title on the confirmation page if displayed. | Electrical Machines-II | Electrical Machines-II is displayed as the ordered item if included by the page. |
| OPC-087 | Verify COD is shown as the payment method after confirmation. | COD | Confirmation contains Cash on Delivery or the documented COD label. |
| OPC-088 | Verify checkout address is reflected in confirmation if displayed. | Srinivas / Hyderabad / 500090 / 9876543211 | Confirmation details match the submitted address and phone. |
| OPC-089 | Verify FLAT50 discount appears in confirmation or order summary. | FLAT50 | Applied discount is shown consistently if the page provides totals. |
| OPC-090 | Refresh the confirmation page. | Successful order | Confirmation remains stable or shows a safe order lookup state without duplicate orders. |
| OPC-091 | Open an invalid or unknown order confirmation ID. | Invalid order ID | Invalid order is denied or a not-found message is shown. |
| OPC-092 | Open confirmation directly before login. | Protected order route | User is redirected to login or denied access. |

### OP-11: Session, Refresh, and Browser-Navigation Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-093 | Add item, apply coupon, then refresh before checkout. | Target item / FLAT50 | Cart/coupon state remains consistent or follows the documented session policy. |
| OPC-094 | Refresh Checkout after entering valid details. | Valid checkout data | Data remains or is safely cleared according to application behavior. |
| OPC-095 | Refresh Payment after selecting COD. | COD selected | Payment selection remains or resets consistently. |
| OPC-096 | Use browser Back after placing an order. | Successful order | Stale order-payment submission is not repeated and protected state remains stable. |
| OPC-097 | Copy and open the confirmation URL after logout. | Order confirmation route | Confirmation is denied or login is required. |
| OPC-098 | Use browser Back after logout from checkout. | Ended session | Protected checkout/cart data is not accessible. |
| OPC-099 | Keep the session idle until timeout during checkout. | Active checkout session | Session expires and protected access requires re-login. |

### OP-12: UI, Accessibility, and Responsive Behavior

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-100 | Open Cart, Checkout, and Payment at desktop resolution. | Desktop viewport | Controls and content are visible and usable. |
| OPC-101 | Open Cart, Checkout, and Payment at tablet resolution. | Tablet viewport | Layout adapts without overlapping controls. |
| OPC-102 | Open Cart, Checkout, and Payment at mobile resolution. | Mobile viewport | Layout adapts and all required actions remain usable. |
| OPC-103 | Verify confirmation title at desktop, tablet, and mobile resolutions. | Responsive viewports | Confirmation title remains visible and readable. |
| OPC-104 | Navigate checkout fields using keyboard only. | Valid checkout data | Fields and Continue to Payment are reachable in logical order. |
| OPC-105 | Select COD and Place Order using keyboard. | COD / Valid checkout | Controls receive visible focus and can be activated. |
| OPC-106 | Resize from desktop to mobile during checkout. | Responsive viewport changes | Content adapts and entered values are retained safely. |
| OPC-107 | Test all order pages at 200 percent zoom. | 200% zoom | Text and controls remain readable and usable. |
| OPC-108 | Verify accessible names and labels for checkout fields and payment controls. | Checkout and payment controls | Fields and controls have meaningful accessible labels. |

### OP-13: API, Network, and Application Stability

| Test Case ID | Test Steps | Test Data | Expected Result |
|---|---|---|---|
| OPC-109 | Complete the full flow with a delayed network response. | Valid data / COD | Loading feedback is shown and final state remains consistent. |
| OPC-110 | Apply coupon when coupon service returns an error. | FLAT50 / API error | Coupon is not falsely applied and a clear error is shown. |
| OPC-111 | Continue to payment when checkout service returns an error. | Valid data / API error | Payment navigation is blocked or retry/error handling is shown. |
| OPC-112 | Place order when order service is unavailable. | Valid data / COD | Order is not falsely confirmed and the application remains stable. |
| OPC-113 | Complete the full flow repeatedly in separate sessions. | Valid data / COD | Consistent orders are created and no stale state crosses sessions. |
| OPC-114 | Execute the full flow with browser developer tools disabled. | Valid data / COD | Normal order flow remains available. |

## 6. Entry and Exit Criteria

### Entry Criteria

- The application and login page are available.
- Valid test credentials are active.
- EEE 2nd year and Electrical Machines-II are available.
- FLAT50 coupon is available.
- COD payment is available.
- Playwright-compatible browser and test environment are prepared.

### Exit Criteria

- All priority positive and negative cases are executed.
- The target book is added successfully.
- FLAT50 is applied or rejected correctly according to application behavior.
- Valid checkout details are accepted.
- COD is selected.
- One order is placed without duplicate submission.
- Order confirmation title/page is verified.
- Unauthorized and invalid operations fail safely.

## 7. Priority Classification

| Priority | Test Cases |
|---|---|
| High | OPC-001 to OPC-022, OPC-030 to OPC-053, OPC-067 to OPC-092, OPC-093 to OPC-099 |
| Medium | OPC-023 to OPC-029, OPC-054 to OPC-066, OPC-100 to OPC-114 |
| Low | OPC-100 to OPC-108 |
