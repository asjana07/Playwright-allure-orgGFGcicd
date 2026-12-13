# OpenCart Comprehensive Test Plan

## Application Overview

OpenCart is a free, open-source e-commerce platform providing comprehensive tools for managing an online store. This test plan covers functional testing across all major modules: Catalog management, Customer management, Sales/Orders, Payment gateways, Shipping, Marketing, System configuration, and Store-front functionality. Tests include happy path scenarios, edge cases, error handling, and data validation.

## Test Scenarios

### 1. Catalog Management - Categories

**Seed:** `tests/seed.spec.ts`

#### 1.1. Create a new product category with valid data

**File:** `tests/catalog/category-create.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Categories
  3. Click 'Add New' button
  4. Fill in category name (e.g., 'Electronics')
  5. Add category description
  6. Set category meta tag title
  7. Set category meta tag description
  8. Upload category image
  9. Set display status to 'Enabled'
  10. Click 'Save' button

**Expected Results:**
  - Category is created successfully
  - Success message is displayed
  - Category appears in the category list
  - Category is accessible from storefront

#### 1.2. Edit existing category information

**File:** `tests/catalog/category-edit.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Categories
  3. Select a category from the list
  4. Click 'Edit' button
  5. Modify category name to a new value
  6. Update description with new content
  7. Change category image
  8. Modify SEO settings
  9. Click 'Save' button

**Expected Results:**
  - Category changes are saved successfully
  - Updated information is reflected in admin panel
  - Changes are visible on storefront
  - SEO data is properly updated

#### 1.3. Delete a category and verify removal

**File:** `tests/catalog/category-delete.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Categories
  3. Select a test category from the list
  4. Click 'Delete' button
  5. Confirm deletion in the confirmation dialog

**Expected Results:**
  - Category is removed from the list
  - Success message is displayed
  - Category is no longer accessible from storefront
  - Products in that category are handled appropriately

#### 1.4. Create category with special characters and Unicode

**File:** `tests/catalog/category-special-chars.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Categories
  3. Click 'Add New' button
  4. Fill category name with special characters (e.g., 'Café & Bakery')
  5. Add description with Unicode characters (e.g., 日本製品)
  6. Set meta title with special characters
  7. Click 'Save' button

**Expected Results:**
  - Category is created with special characters preserved
  - Data is correctly displayed in admin panel
  - Special characters render correctly on storefront
  - SEO metadata handles special characters properly

#### 1.5. Organize categories into parent-child hierarchy

**File:** `tests/catalog/category-hierarchy.spec.ts`

**Steps:**
  1. Create a parent category (e.g., 'Clothing')
  2. Create subcategories (e.g., 'Men', 'Women', 'Kids')
  3. Navigate to each subcategory edit page
  4. Set parent category relationship
  5. Verify hierarchy is properly saved
  6. View category structure on storefront

**Expected Results:**
  - Parent-child relationships are properly established
  - Category hierarchy displays correctly in admin panel
  - Breadcrumb navigation works on storefront
  - Subcategories are accessible from parent category

### 2. Catalog Management - Products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add a simple product with all required fields

**File:** `tests/catalog/product-create-simple.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Click 'Add New' button
  4. Enter product name (e.g., 'Wireless Headphones')
  5. Select product category
  6. Enter product description
  7. Set product price
  8. Set product quantity/stock
  9. Set product status to 'Enabled'
  10. Click 'Save' button

**Expected Results:**
  - Product is created successfully
  - Product appears in product list
  - Product is visible on storefront
  - Correct pricing is displayed
  - Stock quantity is accurate

#### 2.2. Create a product with multiple images

**File:** `tests/catalog/product-multiple-images.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Create a new product with basic information
  4. Navigate to 'Image' section
  5. Upload main product image
  6. Add 3 additional product images
  7. Set image sort order
  8. Click 'Save' button

**Expected Results:**
  - All images are uploaded successfully
  - Main image is displayed as primary
  - Image gallery works on storefront
  - Images load in correct order
  - Image thumbnails display properly

#### 2.3. Add product options and variants

**File:** `tests/catalog/product-options.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Select a product to edit
  4. Go to 'Option' section
  5. Add option (e.g., 'Size': S, M, L, XL)
  6. Add another option (e.g., 'Color': Red, Blue, Green)
  7. Set option prices/modifiers if needed
  8. Click 'Save' button
  9. Verify options appear on storefront

**Expected Results:**
  - Options are added to product successfully
  - Options display correctly on product page
  - Option combinations work properly
  - Price modifiers apply correctly
  - Customer can select option combinations

#### 2.4. Create product with discount and special pricing

**File:** `tests/catalog/product-discounts.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Select or create a product
  4. Navigate to 'Discount' section
  5. Add quantity-based discount (e.g., 10% off for qty > 5)
  6. Navigate to 'Special' section
  7. Add special price with date range
  8. Click 'Save' button

**Expected Results:**
  - Discount pricing is correctly configured
  - Special price is applied within date range
  - Discount shows on product page
  - Price calculations are accurate
  - Discount period validation works

#### 2.5. Add product attributes

**File:** `tests/catalog/product-attributes.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Select or create a product
  4. Navigate to 'Attribute' section
  5. Select attribute group (e.g., 'Specifications')
  6. Add attributes (e.g., 'Brand', 'Material', 'Warranty')
  7. Assign values to each attribute
  8. Click 'Save' button

**Expected Results:**
  - Attributes are added successfully
  - Attributes display on product detail page
  - Attribute values are correctly assigned
  - Attributes are searchable and filterable
  - Product comparison includes attributes

#### 2.6. Edit product and verify change propagation

**File:** `tests/catalog/product-edit.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Select an existing product
  4. Modify product name
  5. Update price
  6. Change description
  7. Update stock quantity
  8. Click 'Save' button
  9. Verify changes on storefront

**Expected Results:**
  - All product changes are saved
  - Changes are reflected on storefront immediately
  - Price updates are correct
  - Stock information is current
  - Product details display properly

#### 2.7. Delete a product

**File:** `tests/catalog/product-delete.spec.ts`

**Steps:**
  1. Navigate to admin dashboard
  2. Go to Catalog > Products
  3. Select a test product
  4. Click 'Delete' button
  5. Confirm deletion

**Expected Results:**
  - Product is removed from product list
  - Product is no longer visible on storefront
  - Product reviews/ratings are handled appropriately
  - Related products list updates if needed

### 3. Customer Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Register a new customer account

**File:** `tests/customer/register-account.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Click 'Account' > 'Register' or 'My Account' > 'Register'
  3. Fill in first name
  4. Fill in last name
  5. Enter email address
  6. Enter password
  7. Confirm password
  8. Select checkbox to agree to terms
  9. Click 'Continue' or 'Register' button

**Expected Results:**
  - Account is created successfully
  - Confirmation message is displayed
  - Customer can log in with new credentials
  - Customer profile is created in admin panel
  - Email verification is sent (if configured)

#### 3.2. Customer login with valid credentials

**File:** `tests/customer/login-valid.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Click 'Account' > 'Login'
  3. Enter registered email address
  4. Enter correct password
  5. Click 'Login' button

**Expected Results:**
  - Customer is logged in successfully
  - Dashboard/account page is displayed
  - Customer name appears in header/navigation
  - Session is properly established
  - Personalized content loads correctly

#### 3.3. Reject login with invalid credentials

**File:** `tests/customer/login-invalid.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Click 'Account' > 'Login'
  3. Enter email address
  4. Enter incorrect password
  5. Click 'Login' button

**Expected Results:**
  - Login fails with error message
  - Customer is not authenticated
  - Error message indicates invalid credentials
  - No session is created
  - Login form is cleared for retry

#### 3.4. Edit customer profile information

**File:** `tests/customer/edit-profile.spec.ts`

**Steps:**
  1. Log in as a customer
  2. Navigate to 'My Account' > 'Edit Account'
  3. Modify first name
  4. Modify last name
  5. Update email address
  6. Click 'Continue' or 'Save' button

**Expected Results:**
  - Profile changes are saved successfully
  - Updated information is reflected in account page
  - Changes appear in admin customer list
  - No duplicate accounts are created
  - Email change confirmation sent if applicable

#### 3.5. Add and edit customer address

**File:** `tests/customer/address-management.spec.ts`

**Steps:**
  1. Log in as a customer
  2. Navigate to 'My Account' > 'Address Book'
  3. Click 'Add New Address'
  4. Fill in address details (street, city, state, postal code, country)
  5. Set address as default if desired
  6. Click 'Continue' button
  7. Edit the address and modify a field
  8. Save changes

**Expected Results:**
  - Address is added successfully
  - Address appears in address book
  - Default address is properly set
  - Address can be selected during checkout
  - Edit functionality works correctly
  - Multiple addresses can be stored

#### 3.6. Change customer password

**File:** `tests/customer/change-password.spec.ts`

**Steps:**
  1. Log in as a customer
  2. Navigate to 'My Account' > 'Change Password'
  3. Enter current password
  4. Enter new password
  5. Confirm new password
  6. Click 'Continue' button
  7. Log out and log in with new password

**Expected Results:**
  - Password change is successful
  - Old password no longer works
  - New password authenticates correctly
  - Confirmation message is displayed
  - Login still works after password change

#### 3.7. View customer order history

**File:** `tests/customer/order-history.spec.ts`

**Steps:**
  1. Log in as a customer with previous orders
  2. Navigate to 'My Account' > 'Order History'
  3. Verify orders are listed
  4. Click on an order to view details
  5. Verify order information is complete

**Expected Results:**
  - All customer orders are displayed
  - Orders show order number, date, and status
  - Order totals are correct
  - Clicking order shows detailed information
  - Order history is accurate

#### 3.8. Delete customer account

**File:** `tests/customer/delete-account.spec.ts`

**Steps:**
  1. Log in as a test customer
  2. Navigate to 'My Account' > 'Edit Account'
  3. Click 'Delete Account' button
  4. Confirm deletion
  5. Attempt to log in with deleted account

**Expected Results:**
  - Account is deleted successfully
  - Login fails with deleted account credentials
  - Account is removed from admin customer list
  - No data is accessible with deleted account
  - Confirmation message is displayed

### 4. Shopping Cart and Checkout

**Seed:** `tests/seed.spec.ts`

#### 4.1. Add single product to cart

**File:** `tests/checkout/add-to-cart.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Verify product details are displayed
  3. Enter quantity (1)
  4. Click 'Add to Cart' button
  5. Verify product is added to cart
  6. Check cart notification or icon update

**Expected Results:**
  - Product is added to cart successfully
  - Cart quantity updates correctly
  - Cart total is calculated properly
  - Success message is displayed
  - Cart icon/counter shows updated count

#### 4.2. Add product with options to cart

**File:** `tests/checkout/add-to-cart-with-options.spec.ts`

**Steps:**
  1. Navigate to product with options (Size, Color, etc.)
  2. Select option value (e.g., Size: Large)
  3. Select another option value (e.g., Color: Blue)
  4. Set quantity
  5. Click 'Add to Cart' button

**Expected Results:**
  - Product with selected options is added to cart
  - Selected options are preserved in cart
  - Cart displays product with option specifications
  - No price modifier errors occur
  - Cart total reflects option pricing

#### 4.3. Update cart quantities

**File:** `tests/checkout/update-cart-quantity.spec.ts`

**Steps:**
  1. Add product to cart
  2. Navigate to cart page
  3. Change quantity from 1 to 3
  4. Update the change
  5. Verify cart total updates

**Expected Results:**
  - Quantity is updated successfully
  - Cart subtotal recalculates correctly
  - Product line total is accurate
  - Cart totals update without page refresh
  - No duplicate items are created

#### 4.4. Remove product from cart

**File:** `tests/checkout/remove-from-cart.spec.ts`

**Steps:**
  1. Add multiple products to cart
  2. Navigate to cart page
  3. Click 'Remove' button for one product
  4. Verify product is removed
  5. Check cart totals update

**Expected Results:**
  - Product is removed from cart
  - Cart total updates correctly
  - Other cart items remain unchanged
  - Cart displays correct remaining items
  - Empty cart message shows if all items removed

#### 4.5. Apply coupon code to cart

**File:** `tests/checkout/apply-coupon.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to cart page
  3. Locate coupon code input field
  4. Enter valid coupon code
  5. Click 'Apply Coupon' button
  6. Verify discount is applied

**Expected Results:**
  - Coupon code is validated successfully
  - Discount amount is calculated correctly
  - Cart total reflects discount
  - Coupon details are displayed in cart
  - Success message confirms coupon application

#### 4.6. Checkout as guest

**File:** `tests/checkout/guest-checkout.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Select 'Guest Checkout' option
  4. Fill in billing address
  5. Fill in email address
  6. Select shipping method
  7. Select payment method
  8. Review order summary
  9. Click 'Confirm Order' button

**Expected Results:**
  - Guest checkout completes successfully
  - Order is created without account
  - Order confirmation is displayed
  - Confirmation email is sent to provided address
  - Order can be tracked with order number

#### 4.7. Checkout as registered customer

**File:** `tests/checkout/customer-checkout.spec.ts`

**Steps:**
  1. Log in as registered customer
  2. Add products to cart
  3. Navigate to checkout
  4. Verify saved addresses are available
  5. Select shipping address from saved addresses
  6. Select billing address (same as shipping if applicable)
  7. Select shipping method
  8. Select payment method
  9. Review order
  10. Click 'Confirm Order' button

**Expected Results:**
  - Checkout completes successfully
  - Saved addresses are properly retrieved
  - Order is associated with customer account
  - Order confirmation is displayed
  - Order appears in customer order history
  - Order confirmation email is sent

### 5. Orders and Payments

**Seed:** `tests/seed.spec.ts`

#### 5.1. Create order from admin panel

**File:** `tests/sales/create-order-admin.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Click 'Add New Order'
  4. Select or search for customer
  5. Add products to order
  6. Select shipping address
  7. Select shipping method
  8. Select payment method
  9. Review order summary
  10. Click 'Save' button

**Expected Results:**
  - Order is created successfully
  - Order number is generated
  - Order appears in order list
  - Order status is set correctly
  - Order total is calculated accurately

#### 5.2. View order details

**File:** `tests/sales/view-order-details.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Search for or locate specific order
  4. Click on order to view details

**Expected Results:**
  - Order details page loads correctly
  - All order information is displayed (products, address, totals)
  - Order history/timeline is shown
  - Payment information is visible
  - Shipping information is displayed

#### 5.3. Update order status

**File:** `tests/sales/update-order-status.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Select an order
  4. Click 'Edit' button
  5. Change order status (Pending → Processing → Shipped, etc.)
  6. Add comment if needed
  7. Click 'Save' button

**Expected Results:**
  - Order status is updated successfully
  - Status change is recorded in order history
  - Customer is notified of status change (if configured)
  - Order timeline reflects status update
  - Status appears correctly on customer account

#### 5.4. Add order comment/note

**File:** `tests/sales/add-order-comment.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Select an order
  4. Find comments section
  5. Add new comment/note
  6. Set comment as visible to customer or internal only
  7. Click 'Add' button

**Expected Results:**
  - Comment is added to order successfully
  - Comment appears in order history
  - Public comments visible to customer if set
  - Internal comments remain hidden from customer
  - Timestamp and admin name are recorded

#### 5.5. Process refund for order

**File:** `tests/sales/process-refund.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Select a completed order
  4. Click 'Refund' button
  5. Select products to refund or full refund
  6. Set refund reason
  7. Click 'Process Refund' button

**Expected Results:**
  - Refund is processed successfully
  - Order status changes to 'Refunded'
  - Refund amount is calculated correctly
  - Customer is notified of refund
  - Refund details are recorded in order

#### 5.6. Generate and send order invoice

**File:** `tests/sales/generate-invoice.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Select an order
  4. Click 'Generate Invoice' button
  5. Review invoice preview
  6. Click 'Send' button to email invoice

**Expected Results:**
  - Invoice is generated successfully
  - Invoice includes all order details
  - Invoice PDF is created
  - Invoice is emailed to customer
  - Invoice is archived in order

#### 5.7. Generate shipment/tracking info

**File:** `tests/sales/generate-shipment.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Sales > Orders
  3. Select a processing order
  4. Click 'Shipment' or 'Add Shipment' button
  5. Select items to ship
  6. Enter tracking information (optional)
  7. Click 'Save Shipment' button

**Expected Results:**
  - Shipment is created successfully
  - Tracking number is recorded
  - Customer is notified with tracking info
  - Shipment appears in order timeline
  - Order status updates to 'Shipped'

### 6. Storefront Navigation and Search

**Seed:** `tests/seed.spec.ts`

#### 6.1. Browse products by category

**File:** `tests/storefront/browse-category.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Click on category from menu or banner
  3. Verify category page loads
  4. Check products are listed
  5. Verify category description is displayed
  6. Check product count is accurate

**Expected Results:**
  - Category page loads successfully
  - All products in category are displayed
  - Pagination works if multiple pages
  - Category information is correct
  - Breadcrumb navigation shows current location

#### 6.2. Search for products using search bar

**File:** `tests/storefront/search-products.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Click on search bar
  3. Enter search keyword (e.g., 'headphones')
  4. Press Enter or click Search button
  5. Verify search results are displayed

**Expected Results:**
  - Search results page loads
  - Products matching keyword are displayed
  - Search results count is accurate
  - Product images and prices are shown
  - Sorting options are available

#### 6.3. Filter products by attributes

**File:** `tests/storefront/filter-products.spec.ts`

**Steps:**
  1. Browse to category page or search results
  2. Locate filter sidebar
  3. Select filter option (e.g., Price range: $50-$100)
  4. Select another filter (e.g., Brand: Sony)
  5. Verify results update to match filters
  6. Remove filters and verify results change

**Expected Results:**
  - Filters are applied correctly
  - Product list updates based on filters
  - All displayed products match filter criteria
  - Filter selections are clearly shown
  - Multiple filters can be combined

#### 6.4. Sort products by different criteria

**File:** `tests/storefront/sort-products.spec.ts`

**Steps:**
  1. Navigate to product list or search results
  2. Locate sort dropdown
  3. Select 'Sort by Price: Low to High'
  4. Verify products are re-ordered by price ascending
  5. Select 'Sort by Price: High to Low'
  6. Verify products are re-ordered by price descending
  7. Test 'Sort by Newest' and 'Sort by Rating'

**Expected Results:**
  - Products are sorted correctly by price ascending
  - Products are sorted correctly by price descending
  - Products are sorted by date/rating as expected
  - Sort order updates list immediately
  - Sort selection is retained during navigation

#### 6.5. View product details page

**File:** `tests/storefront/product-details.spec.ts`

**Steps:**
  1. Navigate to product list
  2. Click on product
  3. Verify product image gallery loads
  4. Check product name, price, and rating
  5. Review product description
  6. Verify availability/stock status
  7. Check product options if available
  8. Review customer reviews section

**Expected Results:**
  - Product details page displays all information
  - Product images display correctly
  - Price is shown accurately
  - Product rating is displayed if available
  - Description is complete and formatted
  - Stock status is accurate
  - Options are selectable

#### 6.6. View related and recommended products

**File:** `tests/storefront/related-products.spec.ts`

**Steps:**
  1. Navigate to product details page
  2. Scroll to 'Related Products' section
  3. Verify related products are displayed
  4. Check 'Recommended Products' or 'Also Bought' section
  5. Verify recommendations are relevant

**Expected Results:**
  - Related products section displays relevant products
  - Recommended products are shown
  - Products have images, names, and prices
  - Clicking related product navigates to that product
  - Recommendations are logically related

#### 6.7. Read and rate product reviews

**File:** `tests/storefront/product-reviews.spec.ts`

**Steps:**
  1. Navigate to product details page
  2. Scroll to reviews section
  3. Read existing reviews
  4. Click 'Write a Review' button
  5. Fill in review form (rating, title, comment)
  6. Submit review

**Expected Results:**
  - Existing reviews are displayed
  - Review ratings and text are visible
  - Review submission form appears
  - Review is submitted successfully
  - Review appears in list (after moderation if applicable)
  - Product rating is updated

### 7. Shipping and Delivery

**Seed:** `tests/seed.spec.ts`

#### 7.1. Select shipping method during checkout

**File:** `tests/shipping/select-shipping-method.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Fill in shipping address
  4. Navigate to shipping method selection
  5. Verify available shipping options are displayed
  6. Select a shipping method
  7. Verify shipping cost is calculated

**Expected Results:**
  - All available shipping methods are displayed
  - Shipping cost is calculated correctly
  - Shipping method can be selected
  - Total price updates with shipping cost
  - Delivery time estimate is shown if available

#### 7.2. Calculate shipping cost based on address

**File:** `tests/shipping/calculate-shipping-cost.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Enter shipping address (domestic)
  4. Verify domestic shipping cost
  5. Change address to international destination
  6. Verify international shipping cost is calculated
  7. Compare costs between destinations

**Expected Results:**
  - Shipping cost is calculated based on address
  - Domestic shipping shows correct rate
  - International shipping shows correct rate
  - Different destinations have appropriate costs
  - Costs are accurate based on shipping configuration

#### 7.3. Track order with tracking number

**File:** `tests/shipping/track-shipment.spec.ts`

**Steps:**
  1. Place an order with tracking
  2. Receive tracking number in email
  3. Navigate to 'Track Order' page
  4. Enter order number and email
  5. Click 'Track' button
  6. Verify shipment status is displayed

**Expected Results:**
  - Order tracking page is accessible
  - Tracking information is displayed
  - Current shipment status is shown
  - Tracking events are listed in order
  - Carrier information is provided

#### 7.4. View shipping policy

**File:** `tests/shipping/view-shipping-policy.spec.ts`

**Steps:**
  1. Navigate to storefront
  2. Find link to shipping policy (typically in footer)
  3. Click on shipping policy link
  4. Verify policy page loads

**Expected Results:**
  - Shipping policy page loads
  - Policy information is complete
  - Shipping costs and timeframes are clear
  - Return/exchange information is included
  - Policy is professionally formatted

### 8. Promotions and Discounts

**Seed:** `tests/seed.spec.ts`

#### 8.1. Apply percentage-based coupon

**File:** `tests/promotions/coupon-percentage.spec.ts`

**Steps:**
  1. Create coupon with 20% discount
  2. Add products to cart
  3. Navigate to cart
  4. Enter coupon code
  5. Apply coupon
  6. Verify discount is calculated as percentage

**Expected Results:**
  - Coupon is validated
  - Percentage discount is applied correctly
  - Cart total reflects discount
  - Discount amount is clearly shown
  - Success message confirms application

#### 8.2. Apply fixed amount coupon

**File:** `tests/promotions/coupon-fixed.spec.ts`

**Steps:**
  1. Create coupon with $10 fixed discount
  2. Add products to cart
  3. Navigate to cart
  4. Enter coupon code
  5. Apply coupon
  6. Verify discount is $10 fixed amount

**Expected Results:**
  - Fixed amount coupon is applied
  - Discount amount is exactly $10
  - Cart total reflects discount
  - Discount line shows exact amount
  - No additional calculation occurs

#### 8.3. Apply coupon with minimum purchase requirement

**File:** `tests/promotions/coupon-minimum.spec.ts`

**Steps:**
  1. Create coupon with $50 minimum purchase
  2. Add product under $50 value
  3. Try to apply coupon
  4. Verify error message appears
  5. Add more products to meet minimum
  6. Apply coupon successfully

**Expected Results:**
  - Coupon requires minimum purchase amount
  - Error message when minimum not met
  - Coupon applies when minimum is met
  - Message clearly indicates requirement
  - Cart updates properly when minimum reached

#### 8.4. Apply volume/quantity-based discount

**File:** `tests/promotions/volume-discount.spec.ts`

**Steps:**
  1. Create product with quantity discounts (10% off for qty > 5)
  2. Add 3 items to cart
  3. Verify no discount applied
  4. Update quantity to 6
  5. Verify 10% discount is applied
  6. Check price per item reflects discount

**Expected Results:**
  - Volume discount is recognized
  - Discount applies when threshold is met
  - Unit price updates correctly
  - Cart total reflects volume discount
  - Discount is clearly visible

#### 8.5. Apply promotional banner or seasonal sale

**File:** `tests/promotions/seasonal-sale.spec.ts`

**Steps:**
  1. Create promotional products with special pricing
  2. Navigate to storefront
  3. Verify promotional banner/notice is displayed
  4. Browse sale section if available
  5. View products with sale prices
  6. Add sale product to cart
  7. Verify sale price is used in cart

**Expected Results:**
  - Promotional banner is visible
  - Sale prices are displayed on products
  - Original price is shown with strikethrough
  - Sale products appear in sale section
  - Cart uses sale price, not regular price

#### 8.6. Expire/invalidate expired coupon

**File:** `tests/promotions/expired-coupon.spec.ts`

**Steps:**
  1. Create coupon with expiration date set to yesterday
  2. Add products to cart
  3. Try to apply expired coupon
  4. Verify error message appears
  5. Create new valid coupon and apply
  6. Verify new coupon works

**Expected Results:**
  - Expired coupon is rejected
  - Clear error message indicates expiration
  - Valid coupon works as expected
  - System correctly validates coupon dates
  - No discount applied with expired code

### 9. Payment Gateway Integration

**Seed:** `tests/seed.spec.ts`

#### 9.1. Complete checkout with credit card payment

**File:** `tests/payments/credit-card.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Fill billing address
  4. Select 'Credit Card' payment method
  5. Fill card number (test: 4111111111111111)
  6. Fill expiration date
  7. Fill CVV
  8. Review order summary
  9. Click 'Place Order' button

**Expected Results:**
  - Payment form is displayed
  - Credit card details are requested
  - Payment is processed successfully
  - Order confirmation is displayed
  - Order appears in customer account
  - Confirmation email is sent

#### 9.2. Reject payment with invalid card

**File:** `tests/payments/invalid-card.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Select credit card payment
  4. Enter invalid card number (4000000000000002)
  5. Fill valid expiration and CVV
  6. Click 'Place Order' button

**Expected Results:**
  - Payment is declined
  - Error message is displayed
  - Order is not created
  - Customer is returned to payment form
  - No charge is applied

#### 9.3. Complete checkout with PayPal payment

**File:** `tests/payments/paypal.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Select 'PayPal' payment method
  4. Click 'Pay with PayPal' button
  5. Redirected to PayPal login (test environment)
  6. Complete PayPal authentication
  7. Return to store and confirm payment

**Expected Results:**
  - PayPal payment method is available
  - Redirect to PayPal works correctly
  - Authentication is successful
  - Return to store is automatic
  - Order is created with PayPal payment
  - Confirmation is sent

#### 9.4. Complete checkout with bank transfer

**File:** `tests/payments/bank-transfer.spec.ts`

**Steps:**
  1. Add products to cart
  2. Navigate to checkout
  3. Select 'Bank Transfer' payment method
  4. Review bank details displayed
  5. Click 'Place Order' button
  6. Verify order is placed with 'Pending' status

**Expected Results:**
  - Bank transfer option is available
  - Bank account details are displayed
  - Order is created with 'Pending Payment' status
  - Customer receives instructions
  - Order can be tracked and monitored

#### 9.5. Refund payment to original card

**File:** `tests/payments/refund-payment.spec.ts`

**Steps:**
  1. Locate completed order in admin
  2. Open order details
  3. Click 'Refund' button
  4. Select items to refund
  5. Select 'Refund to Original Card'
  6. Process refund

**Expected Results:**
  - Refund is processed successfully
  - Amount is refunded to original card
  - Order status changes to 'Refunded'
  - Refund appears in payment history
  - Customer is notified of refund

### 10. System Configuration and Settings

**Seed:** `tests/seed.spec.ts`

#### 10.1. Configure general store settings

**File:** `tests/admin/store-settings.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Settings > General
  3. Update store name
  4. Update store email
  5. Update store phone
  6. Update store address
  7. Save settings

**Expected Results:**
  - Settings are saved successfully
  - Store information is updated
  - Changes appear on storefront
  - Emails sent use correct from address
  - Contact information is accurate

#### 10.2. Configure multiple languages

**File:** `tests/admin/language-settings.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Localisation > Language
  3. Select default language
  4. Add additional language (e.g., Spanish)
  5. Verify language content can be translated
  6. Set language status to 'Enabled'
  7. Navigate to storefront and verify language selector

**Expected Results:**
  - Multiple languages are configured
  - Language switching works on storefront
  - Content displays in selected language
  - Default language is set correctly
  - Language selector is functional

#### 10.3. Configure currency settings

**File:** `tests/admin/currency-settings.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Localisation > Currency
  3. Set default currency to USD
  4. Add additional currency (EUR)
  5. Set currency conversion rates
  6. Enable/disable currencies
  7. Verify on storefront currency selector

**Expected Results:**
  - Multiple currencies are configured
  - Currency switching works on storefront
  - Prices display in selected currency
  - Conversion rates are applied correctly
  - Default currency is set properly

#### 10.4. Configure tax settings

**File:** `tests/admin/tax-settings.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Localisation > Tax
  3. Create tax rate (e.g., 10% sales tax)
  4. Set tax class
  5. Configure tax rules for different zones
  6. Save tax configuration
  7. Test tax calculation in cart

**Expected Results:**
  - Tax rules are created successfully
  - Tax is calculated correctly in cart
  - Different zones have different tax rates
  - Tax is included/excluded based on settings
  - Order shows correct tax amount

#### 10.5. Configure email settings

**File:** `tests/admin/email-settings.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Settings > Mail
  3. Configure SMTP settings
  4. Set from email address
  5. Test email configuration
  6. Verify confirmation emails are sent

**Expected Results:**
  - Email configuration is saved
  - Test email is sent successfully
  - Order confirmation emails are sent
  - From address is correct
  - Email formatting is proper

#### 10.6. Configure security and SSL

**File:** `tests/admin/ssl-security.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to System > Settings > General
  3. Locate SSL configuration
  4. Enable SSL for entire store or specific pages
  5. Test HTTP to HTTPS redirect
  6. Verify secure connection on checkout

**Expected Results:**
  - SSL is properly configured
  - HTTPS redirect works correctly
  - Checkout page uses secure connection
  - No mixed content warnings
  - Security indicators show on checkout

### 11. Admin Panel User Management

**Seed:** `tests/seed.spec.ts`

#### 11.1. Create admin user with permissions

**File:** `tests/admin/create-admin-user.spec.ts`

**Steps:**
  1. Log in as super admin
  2. Navigate to System > Users > Users
  3. Click 'Add New User'
  4. Fill username
  5. Fill email
  6. Set password
  7. Assign user group/role (e.g., Sales Manager)
  8. Click 'Save' button

**Expected Results:**
  - Admin user is created successfully
  - User can log in with credentials
  - User has appropriate permissions
  - User group is assigned correctly
  - User appears in user list

#### 11.2. Edit admin user permissions

**File:** `tests/admin/edit-user-permissions.spec.ts`

**Steps:**
  1. Log in as super admin
  2. Navigate to System > Users > Users
  3. Select user to edit
  4. Modify user group assignment
  5. Update permissions if available
  6. Save changes

**Expected Results:**
  - User permissions are updated
  - Changes take effect immediately
  - User has new menu options based on permissions
  - Restricted areas are not accessible
  - Audit trail records permission changes

#### 11.3. Delete admin user

**File:** `tests/admin/delete-admin-user.spec.ts`

**Steps:**
  1. Log in as super admin
  2. Navigate to System > Users > Users
  3. Select user to delete
  4. Click 'Delete' button
  5. Confirm deletion
  6. Attempt to log in with deleted user

**Expected Results:**
  - User is deleted successfully
  - User no longer appears in user list
  - Login fails with deleted user credentials
  - User's actions are preserved in audit log
  - No orphaned data is left

#### 11.4. Configure user group and role permissions

**File:** `tests/admin/user-group-permissions.spec.ts`

**Steps:**
  1. Log in as super admin
  2. Navigate to System > Users > User Groups
  3. Create new user group (e.g., Catalog Manager)
  4. Assign permissions (Catalog access, Products edit, etc.)
  5. Save user group
  6. Assign user to group and verify permissions

**Expected Results:**
  - User group is created successfully
  - Permissions are assigned to group
  - Users in group have specified permissions
  - Other modules are restricted
  - Group can be edited and deleted

### 12. Reporting and Analytics

**Seed:** `tests/seed.spec.ts`

#### 12.1. View sales report

**File:** `tests/reports/sales-report.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Reports > Sales > Orders
  3. Select date range
  4. View sales metrics (total orders, total revenue, etc.)
  5. Export report if available

**Expected Results:**
  - Sales report displays correctly
  - Date range filters work
  - Total orders count is accurate
  - Revenue calculations are correct
  - Graphs display sales trends

#### 12.2. View customer report

**File:** `tests/reports/customer-report.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Reports > Customers Online
  3. View active customers
  4. Navigate to Reports > Customer Activity
  5. View customer interactions and orders

**Expected Results:**
  - Customer reports display correct data
  - Online customers are listed
  - Activity timestamps are accurate
  - Customer purchase history is shown
  - Reports can be sorted and filtered

#### 12.3. View product popularity report

**File:** `tests/reports/product-report.spec.ts`

**Steps:**
  1. Log in to admin panel
  2. Navigate to Reports > Products > Products Viewed
  3. Select date range
  4. View product view statistics

**Expected Results:**
  - Product report shows view counts
  - Most viewed products are ranked
  - Date range filtering works
  - Product names and SKUs are displayed
  - View counts are accurate

### 13. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 13.1. Handle out-of-stock product

**File:** `tests/edge-cases/out-of-stock.spec.ts`

**Steps:**
  1. Set product stock to 0
  2. Navigate to product page
  3. Verify 'Out of Stock' message
  4. Attempt to add to cart
  5. Verify Add to Cart button is disabled

**Expected Results:**
  - Out of stock status is displayed
  - Add to Cart button is disabled
  - Clear message indicates unavailability
  - Product cannot be added to cart
  - Notification can be requested (if configured)

#### 13.2. Attempt to access with invalid session

**File:** `tests/edge-cases/invalid-session.spec.ts`

**Steps:**
  1. Log in to customer account
  2. Clear cookies to invalidate session
  3. Try to perform action requiring login
  4. System should redirect to login

**Expected Results:**
  - Session is properly validated
  - User is redirected to login
  - No sensitive data is exposed
  - Login page loads correctly
  - Re-login allows access

#### 13.3. Handle missing product image

**File:** `tests/edge-cases/missing-image.spec.ts`

**Steps:**
  1. Create product without image
  2. Navigate to product page
  3. Verify placeholder image is displayed
  4. Verify no errors are shown

**Expected Results:**
  - Placeholder image displays
  - No 404 errors occur
  - Page loads normally
  - No layout breaks are visible
  - User can still see product details

#### 13.4. Handle extremely long product name

**File:** `tests/edge-cases/long-product-name.spec.ts`

**Steps:**
  1. Create product with very long name (500+ characters)
  2. Navigate to product page
  3. Add to cart and verify display
  4. Check admin display

**Expected Results:**
  - Long name is handled properly
  - Page layout doesn't break
  - Text wraps or truncates appropriately
  - Database stores full name
  - No character encoding issues

#### 13.5. Test with large order quantity

**File:** `tests/edge-cases/large-quantity.spec.ts`

**Steps:**
  1. Add product to cart
  2. Set quantity to very large number (999)
  3. Verify cart calculation
  4. Verify product limit if exists
  5. Proceed to checkout

**Expected Results:**
  - Large quantities are handled
  - Calculations remain accurate
  - No overflow or error occurs
  - Stock validation works correctly
  - Order can be placed if stock available

#### 13.6. Handle concurrent cart updates

**File:** `tests/edge-cases/concurrent-updates.spec.ts`

**Steps:**
  1. Open store in two browser windows
  2. Log in with same customer
  3. Add different products in each window
  4. Verify both carts sync correctly

**Expected Results:**
  - Cart is properly synchronized
  - Last update wins (or merge occurs)
  - No duplicate items are created
  - Cart total is accurate
  - No data corruption occurs

### 14. Performance and Load Testing

**Seed:** `tests/seed.spec.ts`

#### 14.1. Verify page load time for product pages

**File:** `tests/performance/page-load-time.spec.ts`

**Steps:**
  1. Navigate to product page
  2. Measure page load time
  3. Verify load time is under 3 seconds
  4. Check all resources load correctly

**Expected Results:**
  - Page loads within acceptable time
  - No timeout errors occur
  - All images and resources load
  - Page is responsive

#### 14.2. Test site performance with large product catalog

**File:** `tests/performance/large-catalog.spec.ts`

**Steps:**
  1. Load store with 10000+ products
  2. Navigate through categories
  3. Test search with large result set
  4. Test pagination performance

**Expected Results:**
  - Navigation remains responsive
  - Search returns results quickly
  - Pagination loads without delays
  - No memory leaks occur
  - Site remains usable
