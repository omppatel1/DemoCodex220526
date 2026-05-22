# Sauce Demo Test Cases

## Test Scope

The suite validates the main Sauce Demo user journeys and key negative/edge cases:

- Authentication
- Product inventory
- Cart
- Checkout
- Navigation and access control

## Test Case Summary

| ID | Area | Test Case | Type |
| --- | --- | --- | --- |
| AUTH-001 | Authentication | Standard user can login and see inventory page | Smoke, Regression |
| AUTH-002 | Authentication | Locked-out user cannot login | Regression |
| AUTH-003 | Authentication | Invalid credentials show an error | Regression |
| AUTH-004 | Authentication | Missing username is required | Regression |
| AUTH-005 | Authentication | Missing password is required | Regression |
| AUTH-006 | Authentication | Login error can be dismissed | Regression |
| AUTH-007 | Authentication | Logout returns user to login page | Smoke, Regression |
| AUTH-008 | Authentication | Authenticated page redirects to login after logout | Regression |
| INV-001 | Inventory | Inventory displays all available products | Smoke, Regression |
| INV-002 | Inventory | Sort products by name ascending and descending | Regression |
| INV-003 | Inventory | Sort products by price low-to-high and high-to-low | Regression |
| INV-004 | Inventory | Add and remove products from inventory page | Regression |
| INV-005 | Inventory | Product detail page supports add, remove, and back navigation | Regression |
| INV-006 | Inventory | Reset app state clears cart contents | Regression |
| CART-001 | Cart | Cart shows selected products and can remove them | Regression |
| CART-002 | Cart | Continue shopping returns to inventory with cart preserved | Regression |
| CART-003 | Cart | Checkout can start from an empty cart | Regression |
| CHK-001 | Checkout | Complete checkout for multiple products and return home | Smoke, Regression |
| CHK-002 | Checkout | Checkout requires first name | Regression |
| CHK-003 | Checkout | Checkout requires last name | Regression |
| CHK-004 | Checkout | Checkout requires postal code | Regression |
| CHK-005 | Checkout | Cancel from information page returns to cart | Regression |
| CHK-006 | Checkout | Cancel from overview page returns to inventory | Regression |
| NAV-001 | Navigation | Burger menu opens, closes, and navigates to all items | Regression |
| NAV-002 | Navigation | About menu item opens Sauce Labs site | Regression |
| NAV-003 | Navigation | Protected cart page redirects unauthenticated user to login | Regression |

## Detailed Test Cases

### AUTH-001: Standard user can login and see inventory page

**Objective:** Verify that a valid standard user can login successfully.

**Preconditions:**
- Application is available.
- Standard user credentials are configured.

**Test Steps:**
1. Open Sauce Demo login page.
2. Verify username, password, and login button are visible.
3. Enter valid standard username.
4. Enter valid password.
5. Click Login.

**Expected Result:**
- User is redirected to `/inventory.html`.
- Page title is `Products`.
- Inventory list is visible.
- Six inventory items are displayed.
- Cart icon is visible.

### AUTH-002: Locked-out user cannot login

**Objective:** Verify that locked-out users are prevented from logging in.

**Preconditions:**
- Locked-out user credentials are configured.

**Test Steps:**
1. Open Sauce Demo login page.
2. Enter locked-out username.
3. Enter valid password.
4. Click Login.

**Expected Result:**
- User remains on the login page.
- Error message is displayed: `Epic sadface: Sorry, this user has been locked out.`

### AUTH-003: Invalid credentials show an error

**Objective:** Verify that invalid credentials are rejected.

**Test Steps:**
1. Open Sauce Demo login page.
2. Enter invalid username.
3. Enter invalid password.
4. Click Login.

**Expected Result:**
- User remains on login page.
- Error message is displayed: `Epic sadface: Username and password do not match any user in this service`

### AUTH-004: Missing username is required

**Objective:** Verify username required-field validation.

**Test Steps:**
1. Open Sauce Demo login page.
2. Leave username blank.
3. Enter valid password.
4. Click Login.

**Expected Result:**
- Error message is displayed: `Epic sadface: Username is required`

### AUTH-005: Missing password is required

**Objective:** Verify password required-field validation.

**Test Steps:**
1. Open Sauce Demo login page.
2. Enter valid username.
3. Leave password blank.
4. Click Login.

**Expected Result:**
- Error message is displayed: `Epic sadface: Password is required`

### AUTH-006: Login error can be dismissed

**Objective:** Verify that login error messages can be closed by the user.

**Test Steps:**
1. Open Sauce Demo login page.
2. Login with invalid credentials.
3. Verify the error message appears.
4. Click the error close button.

**Expected Result:**
- Login error message is removed from the page.

### AUTH-007: Logout returns user to login page

**Objective:** Verify logout works from the inventory page.

**Test Steps:**
1. Login as standard user.
2. Verify inventory page is loaded.
3. Open burger menu.
4. Click Logout.

**Expected Result:**
- User is redirected to the login page.
- Login form is visible.

### AUTH-008: Authenticated page redirects to login after logout

**Objective:** Verify that a logged-out user cannot directly access authenticated pages.

**Test Steps:**
1. Login as standard user.
2. Logout.
3. Navigate directly to `/inventory.html`.

**Expected Result:**
- User is redirected to login.
- Error message says the page can only be accessed when logged in.

### INV-001: Inventory displays all available products

**Objective:** Verify all expected products are shown on the inventory page.

**Test Steps:**
1. Login as standard user.
2. Read all product names from the inventory page.

**Expected Result:**
- The following products are displayed:
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
  - Sauce Labs Bolt T-Shirt
  - Sauce Labs Fleece Jacket
  - Sauce Labs Onesie
  - Test.allTheThings() T-Shirt (Red)

### INV-002: Sort products by name ascending and descending

**Objective:** Verify name sorting works in both directions.

**Test Steps:**
1. Login as standard user.
2. Select `Name (A to Z)`.
3. Capture displayed product names.
4. Select `Name (Z to A)`.
5. Capture displayed product names.

**Expected Result:**
- Products are sorted alphabetically ascending for `Name (A to Z)`.
- Products are sorted alphabetically descending for `Name (Z to A)`.

### INV-003: Sort products by price low-to-high and high-to-low

**Objective:** Verify price sorting works in both directions.

**Test Steps:**
1. Login as standard user.
2. Select `Price (low to high)`.
3. Capture displayed product prices.
4. Select `Price (high to low)`.
5. Capture displayed product prices.

**Expected Result:**
- Products are sorted by price ascending for low-to-high.
- Products are sorted by price descending for high-to-low.

### INV-004: Add and remove products from inventory page

**Objective:** Verify cart state updates from inventory actions.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Backpack to cart.
3. Verify cart count is `1`.
4. Add Sauce Labs Bike Light to cart.
5. Verify cart count is `2`.
6. Remove Sauce Labs Backpack.

**Expected Result:**
- Cart badge decreases to `1`.
- Removed product shows `Add to cart` again.

### INV-005: Product detail page supports add, remove, and back navigation

**Objective:** Verify product details page behavior.

**Test Steps:**
1. Login as standard user.
2. Open Sauce Labs Backpack product detail page.
3. Verify product details are visible.
4. Add product to cart.
5. Remove product from cart.
6. Click Back to products.

**Expected Result:**
- Product detail URL is loaded.
- Product name, description, and price are visible.
- Cart badge updates after add/remove.
- User returns to inventory page.

### INV-006: Reset app state clears cart contents

**Objective:** Verify reset app state clears cart data.

**Test Steps:**
1. Login as standard user.
2. Add two products to cart.
3. Verify cart count is `2`.
4. Open burger menu.
5. Click Reset App State.
6. Open cart.

**Expected Result:**
- Cart badge is removed.
- Cart page contains zero products.

### CART-001: Cart shows selected products and can remove them

**Objective:** Verify selected products appear in cart and can be removed.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Backpack and Sauce Labs Bike Light.
3. Open cart.
4. Verify both items are visible.
5. Remove Sauce Labs Bike Light.

**Expected Result:**
- Cart initially shows two products.
- Removed item is no longer visible.
- Cart badge updates to `1`.

### CART-002: Continue shopping returns to inventory with cart preserved

**Objective:** Verify continue shopping navigation preserves cart state.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Onesie.
3. Open cart.
4. Click Continue Shopping.

**Expected Result:**
- User returns to inventory page.
- Cart badge still shows `1`.

### CART-003: Checkout can start from an empty cart

**Objective:** Document current application behavior for empty-cart checkout.

**Test Steps:**
1. Login as standard user.
2. Open cart without adding products.
3. Click Checkout.

**Expected Result:**
- Checkout information page opens.

### CHK-001: Complete checkout for multiple products and return home

**Objective:** Verify the full purchase flow.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Backpack and Sauce Labs Bike Light.
3. Open cart.
4. Click Checkout.
5. Enter first name, last name, and postal code.
6. Continue to overview.
7. Verify selected products and order totals.
8. Click Finish.
9. Click Back Home.

**Expected Result:**
- Overview displays two selected products.
- Item total, tax, and total are correct.
- Completion page displays `Thank you for your order!`
- Cart badge is cleared.
- User returns to inventory page.

### CHK-002: Checkout requires first name

**Objective:** Verify first name validation.

**Test Steps:**
1. Login as standard user.
2. Add a product and start checkout.
3. Leave first name blank.
4. Enter last name and postal code.
5. Click Continue.

**Expected Result:**
- Error message is displayed: `Error: First Name is required`

### CHK-003: Checkout requires last name

**Objective:** Verify last name validation.

**Test Steps:**
1. Login as standard user.
2. Add a product and start checkout.
3. Enter first name and postal code.
4. Leave last name blank.
5. Click Continue.

**Expected Result:**
- Error message is displayed: `Error: Last Name is required`

### CHK-004: Checkout requires postal code

**Objective:** Verify postal code validation.

**Test Steps:**
1. Login as standard user.
2. Add a product and start checkout.
3. Enter first name and last name.
4. Leave postal code blank.
5. Click Continue.

**Expected Result:**
- Error message is displayed: `Error: Postal Code is required`

### CHK-005: Cancel from information page returns to cart

**Objective:** Verify checkout cancellation before entering overview.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Onesie.
3. Open cart.
4. Start checkout.
5. Click Cancel on information page.

**Expected Result:**
- User returns to cart page.
- Sauce Labs Onesie remains in cart.

### CHK-006: Cancel from overview page returns to inventory

**Objective:** Verify checkout cancellation from overview page.

**Test Steps:**
1. Login as standard user.
2. Add Sauce Labs Onesie.
3. Start checkout.
4. Enter customer information.
5. Continue to overview.
6. Click Cancel.

**Expected Result:**
- User returns to inventory page.
- Cart badge still shows `1`.

### NAV-001: Burger menu opens, closes, and navigates to all items

**Objective:** Verify burger menu behavior and All Items navigation.

**Test Steps:**
1. Login as standard user.
2. Navigate to cart page.
3. Open burger menu.
4. Close burger menu.
5. Open burger menu again.
6. Click All Items.

**Expected Result:**
- Menu opens and closes correctly.
- All Items navigates back to inventory page.

### NAV-002: About menu item opens Sauce Labs site

**Objective:** Verify the About menu item navigates to Sauce Labs.

**Test Steps:**
1. Login as standard user.
2. Open burger menu.
3. Click About.

**Expected Result:**
- Browser navigates to a Sauce Labs URL.

### NAV-003: Protected cart page redirects unauthenticated user to login

**Objective:** Verify access control for protected cart page.

**Test Steps:**
1. Login as standard user.
2. Logout.
3. Navigate directly to `/cart.html`.

**Expected Result:**
- User is redirected to login.
- Error message says `/cart.html` can only be accessed when logged in.

