# Order Placed - Requirement Document

## Application Information

- **Application URL:** https://book-market-virid.vercel.app/login
- **Project:** PlaywrightAIBasedTesting
- **Feature:** Place an order for the EEE second-year book Electrical Machines-II

## Test Credentials

- **Username / Email:** student@bookmarket.com
- **Password:** password123

## Checkout Details

- **Full Name:** Srinivas
- **Street Address:** Road no 5, Temple street, Hyderabad
- **Pincode:** 500090
- **Phone:** 9876543211

## Objective

Verify that a logged-in student can add **Electrical Machines-II** to the cart, apply the **FLAT50** discount coupon, complete the checkout and payment flow using **Cash on Delivery**, place the order successfully, and verify the order title/page after placing the order.

## Pre-conditions

- The Book Market application is available.
- The test user exists with the credentials listed above.
- The **EEE** category and second-year **Electrical Machines-II** book are available.
- The **FLAT50** discount coupon is available.
- **Cash on Delivery** is available as a payment option.
- The browser starts in a logged-out state.

## Test Steps

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the application URL and log in using `student@bookmarket.com` and `password123`. | Login is successful and the dashboard/application page is displayed. |
| 2 | Select **EEE** from the left panel. | The EEE book section is displayed. |
| 3 | Select the **2nd year** radio button. | The second-year EEE book list is displayed. |
| 4 | Select **Add** for the book **Electrical Machines-II**. | The book is added to the cart and the cart count updates. |
| 5 | Select **Cart** from the top-right panel. | The Cart page is displayed with Electrical Machines-II. |
| 6 | Select the **FLAT50** discount coupon from the right side and select **Apply**. | The FLAT50 coupon is applied and the discount/order total updates. |
| 7 | Select **Proceed to Checkout**. | The Checkout page is displayed. |
| 8 | Enter the checkout details: Full Name `Srinivas`, Street address `Road no 5, Temple street, Hyderabad`, Pincode `500090`, and Phone `9876543211`. | All checkout fields accept and display the entered details. |
| 9 | Select **Continue to Payment**. | The Payment page or payment options are displayed. |
| 10 | Select **Cash on Delivery**. | Cash on Delivery is selected as the payment method. |
| 11 | Select **Place Order**. | The order is submitted successfully and an order confirmation is displayed. |
| 12 | Verify the title after placing the order. | The order confirmation title/page is displayed and the order title or confirmation title is correct. |

## Expected Result

- The user successfully logs in.
- Electrical Machines-II is added to the cart.
- FLAT50 is applied successfully.
- Checkout details are submitted correctly.
- Cash on Delivery is selected.
- The order is placed successfully.
- The order confirmation title/page is visible after order placement.

## Verification Status

- Login is completed with the provided credentials.
- EEE and 2nd year are selected.
- Electrical Machines-II is added to the cart.
- FLAT50 coupon is applied.
- Checkout details are entered.
- Continue to Payment and Cash on Delivery are selected.
- Place Order is selected.
- The post-placement title is verified.
