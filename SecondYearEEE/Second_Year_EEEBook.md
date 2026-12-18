# Second Year EEE Book - Requirement Document

## Application Information

- **Application URL:** https://book-market-virid.vercel.app/login
- **Project:** PlaywrightAIBasedTesting
- **Feature:** Add the Electrical Machines-II book for second-year EEE students

## Test Credentials

- **Username / Email:** student@bookmarket.com
- **Password:** password123

## Objective

Verify that a logged-in student can navigate to the EEE second-year books, add **Electrical Machines-II** to the cart, open the cart, and confirm that the book title is displayed.

## Pre-conditions

- The Book Market application is available.
- The test user exists with the credentials listed above.
- The **EEE** category and the second-year **Electrical Machines-II** book are available.
- The browser starts in a logged-out state.

## Test Steps

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the application URL and log in using `student@bookmarket.com` and `password123`. | Login is successful and the dashboard/application page is displayed. |
| 2 | Select **EEE** from the left panel. | The EEE book section is displayed. |
| 3 | Select the **2nd year** radio button. | The books filtered for the second year are displayed. |
| 4 | Select **Add** for the book **Electrical Machines-II**. | The book is added to the cart and the application confirms the cart update. |
| 5 | Select **Cart** from the top-right panel. | The Cart page is displayed. |
| 6 | Check the title in the Cart page. | **Electrical Machines-II** is displayed as the cart item title. |

## Expected Result

- The user successfully logs in.
- The EEE second-year book list is displayed.
- **Electrical Machines-II** is added to the cart.
- The Cart page contains a title matching **Electrical Machines-II**.

## Verification Status

- Login is completed with the provided credentials.
- EEE is selected from the left panel.
- The 2nd year option is selected.
- The Add action is used for **Electrical Machines-II**.
- The Cart page is opened from the top-right panel.
- The cart title is verified as **Electrical Machines-II**.
