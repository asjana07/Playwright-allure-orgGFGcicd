# DemoQA Complete Test Plan

## Application Overview

DemoQA (https://demoqa.com/) is a comprehensive automation testing practice site created by ToolsQA. It contains 6 main tiles/modules with multiple sub-sections each, designed for learning Selenium, Playwright, and other automation tools. This test plan covers all 6 tiles with detailed test scenarios for functional testing, validation, and edge cases. The site provides a safe environment to practice UI automation with various HTML elements, forms, alerts, windows, widgets, interactions, and a sample e-commerce application.

## Test Scenarios

### 1. Elements Module - Fundamental HTML Elements Testing

**Seed:** `tests/seed.spec.js`

#### 1.1. TextBox input validation with valid and invalid data

**File:** `tests/demoqa/elements/textbox-valid-input.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > TextBox section
  2. Enter full name: 'John Doe'
  3. Enter email: 'john@example.com'
  4. Click Submit button
  5. Verify submission message appears with entered data

**Expected Results:**
  - TextBox form is displayed with input fields
  - Data is accepted and displayed in the output section
  - Success message confirms submission

#### 1.2. TextBox validation with special characters and boundary values

**File:** `tests/demoqa/elements/textbox-special-chars.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > TextBox section
  2. Enter full name with special characters: 'John@#$% D-O.E'
  3. Enter email with multiple dots: 'john.doe.test@example.co.uk'
  4. Click Submit button
  5. Verify output section displays the entered data

**Expected Results:**
  - Special characters are preserved in output
  - Email with multiple dots is accepted
  - Form handles complex input gracefully

#### 1.3. Checkbox selection and deselection functionality

**File:** `tests/demoqa/elements/checkbox-selection.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > CheckBox section
  2. Expand the file tree structure
  3. Select 'Desktop' checkbox
  4. Verify all children checkboxes are checked
  5. Uncheck 'Desktop' checkbox
  6. Verify all children checkboxes are unchecked

**Expected Results:**
  - Parent checkbox selection automatically selects all children
  - Parent checkbox deselection automatically deselects all children
  - Checkbox state changes are reflected in real-time

#### 1.4. Checkbox partial selection handling

**File:** `tests/demoqa/elements/checkbox-partial-selection.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > CheckBox section
  2. Expand the file tree structure
  3. Select only some child checkboxes (e.g., only 'Documents')
  4. Verify parent checkbox shows indeterminate state
  5. Verify that selecting all children auto-checks parent

**Expected Results:**
  - Partial selection shows indeterminate checkbox state
  - Selecting all children automatically checks parent
  - UI correctly reflects checkbox hierarchy

#### 1.5. Radio button selection and verification

**File:** `tests/demoqa/elements/radio-button-selection.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Radio Button section
  2. Click 'Impressive' radio button
  3. Verify success message shows 'Impressive' was selected
  4. Click 'Yes' radio button
  5. Verify previous selection is replaced

**Expected Results:**
  - Only one radio button can be selected at a time
  - Selection change shows appropriate success message
  - Previous selection is automatically deselected

#### 1.6. Web Tables add and search functionality

**File:** `tests/demoqa/elements/webtable-add-record.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Web Tables section
  2. Click 'Add' button
  3. Fill form with new record (First Name: 'Alice', Last Name: 'Smith', Email: 'alice@example.com', Age: '28', Salary: '5000', Department: 'Finance')
  4. Click Submit
  5. Search for 'Alice' in the search box
  6. Verify new record appears in table

**Expected Results:**
  - Add button opens a modal form
  - New record is successfully added to table
  - Search functionality filters results correctly

#### 1.7. Web Tables edit record functionality

**File:** `tests/demoqa/elements/webtable-edit-record.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Web Tables section
  2. Locate existing record
  3. Click Edit button for that record
  4. Modify the salary field to '7500'
  5. Click Submit
  6. Verify the salary change is reflected in table

**Expected Results:**
  - Edit button opens modal with existing data
  - Changes are saved and reflected in table
  - Previous data is overwritten with new values

#### 1.8. Web Tables delete record functionality

**File:** `tests/demoqa/elements/webtable-delete-record.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Web Tables section
  2. Note the current number of records
  3. Click Delete button for a specific record
  4. Confirm deletion
  5. Verify record is removed from table and record count decreases

**Expected Results:**
  - Delete button removes the selected record
  - Table updates immediately after deletion
  - Record count is updated accurately

#### 1.9. Buttons single click functionality

**File:** `tests/demoqa/elements/buttons-click.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Buttons section
  2. Click the 'Click Me' button once
  3. Verify click message appears below button

**Expected Results:**
  - Click button performs single-click action
  - Message appears confirming click was registered

#### 1.10. Buttons double click functionality

**File:** `tests/demoqa/elements/buttons-double-click.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Buttons section
  2. Double-click the 'Double Click Me' button
  3. Verify double-click message appears

**Expected Results:**
  - Double-click action is properly registered
  - Appropriate message displays for double-click event

#### 1.11. Buttons right click functionality

**File:** `tests/demoqa/elements/buttons-right-click.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Buttons section
  2. Right-click the 'Right Click Me' button
  3. Verify right-click message appears

**Expected Results:**
  - Right-click action is captured
  - Context menu does not appear (custom action instead)
  - Right-click message displays

#### 1.12. Links navigation to URLs

**File:** `tests/demoqa/elements/links-navigation.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Links section
  2. Click 'Home' link
  3. Verify navigation to home page or URL change
  4. Navigate back to Links section
  5. Click 'HttpStatus' link
  6. Verify appropriate page/response is received

**Expected Results:**
  - Links navigate to expected URLs
  - Navigation is successful and page loads
  - Page URL changes confirm link functionality

#### 1.13. Broken Links detection

**File:** `tests/demoqa/elements/broken-links-detection.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Broken Links - Images section
  2. Identify broken image (red X or failed image)
  3. Verify broken image URL returns 500 or similar error
  4. Verify broken link redirects to 404 or error page

**Expected Results:**
  - Broken images are displayed with error indicator
  - Broken links show proper HTTP error codes (404, 500, etc.)

#### 1.14. Upload file functionality

**File:** `tests/demoqa/elements/upload-file.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Upload and Download section
  2. Click 'Choose File' button
  3. Select a test file from system
  4. Verify file name appears in upload field
  5. Click Submit or confirm upload

**Expected Results:**
  - File chooser dialog opens
  - Selected file name is displayed
  - File is successfully uploaded

#### 1.15. Download file functionality

**File:** `tests/demoqa/elements/download-file.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Upload and Download section
  2. Click 'Download' button
  3. Verify file download is initiated
  4. Check downloads folder for downloaded file

**Expected Results:**
  - Download button initiates file download
  - File appears in system downloads folder
  - File name matches expected name

#### 1.16. Dynamic properties element visibility toggle

**File:** `tests/demoqa/elements/dynamic-properties-visibility.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Dynamic Properties section
  2. Note initial state of elements (visible/hidden)
  3. Click button to toggle visibility
  4. Verify elements appear/disappear based on toggle

**Expected Results:**
  - Elements are initially in correct state
  - Toggle action changes visibility appropriately
  - Element appears/disappears with animation or immediately

#### 1.17. Dynamic properties button enable/disable

**File:** `tests/demoqa/elements/dynamic-properties-enable.spec.js`

**Steps:**
  1. Navigate to DemoQA Elements > Dynamic Properties section
  2. Note initial button state (enabled/disabled)
  3. Click action button to change state
  4. Verify button becomes enabled/disabled
  5. Attempt interaction with toggled button

**Expected Results:**
  - Button state changes are reflected in UI
  - Disabled button prevents interaction
  - Enabled button allows interaction

### 2. Forms Module - Form Filling and Validation Testing

**Seed:** `tests/seed.spec.js`

#### 2.1. Practice Form successful submission with all required fields

**File:** `tests/demoqa/forms/practice-form-complete.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Fill First Name: 'John'
  3. Fill Last Name: 'Doe'
  4. Fill Email: 'john.doe@example.com'
  5. Fill Mobile: '9876543210'
  6. Select Gender: 'Male'
  7. Select Date of Birth: '01 Jan 2000'
  8. Fill Subject: 'Automation Testing'
  9. Select Hobbies: 'Sports', 'Reading'
  10. Upload a picture file
  11. Fill Current Address: '123 Main Street, New York'
  12. Select State: 'NCR'
  13. Select City: 'Delhi'
  14. Click Submit button
  15. Verify Success modal appears with submitted data

**Expected Results:**
  - All form fields accept input correctly
  - Form validation accepts valid data
  - Success modal displays with correct information
  - Modal can be closed by user

#### 2.2. Practice Form submission with empty required fields

**File:** `tests/demoqa/forms/practice-form-validation.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Leave First Name empty
  3. Leave Last Name empty
  4. Click Submit button
  5. Verify form shows validation errors or prevents submission

**Expected Results:**
  - Form requires first name and last name
  - Validation error message appears for empty fields
  - Submit is prevented without required fields

#### 2.3. Practice Form date picker functionality

**File:** `tests/demoqa/forms/practice-form-date-picker.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Click Date of Birth field
  3. Verify date picker calendar opens
  4. Select a specific date from past
  5. Verify selected date appears in field
  6. Submit form and verify date is captured in success modal

**Expected Results:**
  - Date picker calendar component opens on field click
  - Calendar allows date selection
  - Selected date is displayed in field
  - Date is correctly submitted with form

#### 2.4. Practice Form file upload with image

**File:** `tests/demoqa/forms/practice-form-file-upload.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Click 'Select a file' button for picture upload
  3. Choose an image file (JPG, PNG)
  4. Verify file name displays in upload field
  5. Complete remaining form fields
  6. Submit form
  7. Verify file upload is successful in confirmation

**Expected Results:**
  - File chooser dialog opens on click
  - Selected image file name is displayed
  - Form accepts image file upload
  - Success modal confirms file was submitted

#### 2.5. Practice Form hobby multi-select functionality

**File:** `tests/demoqa/forms/practice-form-hobbies.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Select multiple hobbies by clicking checkboxes
  3. Verify all selected hobbies show checkmarks
  4. Submit form
  5. Verify selected hobbies appear in success modal

**Expected Results:**
  - Multiple hobbies can be selected simultaneously
  - Selected hobbies display checkmarks
  - All selected values are submitted and confirmed

#### 2.6. Practice Form state and city dependent dropdown

**File:** `tests/demoqa/forms/practice-form-state-city.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Click State dropdown
  3. Verify state options appear
  4. Select a state (e.g., 'NCR')
  5. Verify City dropdown is now enabled
  6. Click City dropdown
  7. Verify city options are filtered for selected state
  8. Select a city
  9. Submit form and verify selections in success modal

**Expected Results:**
  - State dropdown displays all available states
  - Selecting state enables city dropdown
  - City dropdown shows only cities for selected state
  - Form data captures both state and city selections

#### 2.7. Practice Form radio button gender selection

**File:** `tests/demoqa/forms/practice-form-gender.spec.js`

**Steps:**
  1. Navigate to DemoQA Forms > Practice Form
  2. Verify three gender options are visible (Male, Female, Other)
  3. Select 'Female' radio button
  4. Verify 'Female' is selected and others are deselected
  5. Select 'Other' radio button
  6. Verify previous selection is replaced
  7. Submit form and verify selected gender in modal

**Expected Results:**
  - All three gender options are available
  - Only one gender can be selected at a time
  - Selection change replaces previous selection
  - Selected gender appears in success modal

### 3. Alerts, Frames & Windows Module - Browser Interaction Testing

**Seed:** `tests/seed.spec.js`

#### 3.1. Browser Windows - New Window open and switch

**File:** `tests/demoqa/alerts-frames/browser-windows-new.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Browser Windows
  2. Click 'New Window' button
  3. Verify new browser window/tab opens
  4. Verify original window/tab is still open
  5. Switch between windows/tabs

**Expected Results:**
  - New window opens successfully
  - New window contains expected content
  - Both windows remain accessible
  - Window switching is possible

#### 3.2. Browser Windows - New Window Message open

**File:** `tests/demoqa/alerts-frames/browser-windows-message.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Browser Windows
  2. Click 'New Window Message' button
  3. Verify message window opens
  4. Check if message window contains expected text or content

**Expected Results:**
  - Message window opens in new tab/window
  - Message content is displayed
  - New window is accessible and readable

#### 3.3. Alert - Simple Alert interaction

**File:** `tests/demoqa/alerts-frames/alert-simple.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Alerts
  2. Click 'Alert' button
  3. Verify JavaScript alert appears with message
  4. Click OK button on alert
  5. Verify alert closes and message appears on page

**Expected Results:**
  - Alert dialog appears with expected message
  - OK button dismisses the alert
  - Page confirms alert was handled

#### 3.4. Alert - Confirm Alert with OK action

**File:** `tests/demoqa/alerts-frames/alert-confirm-ok.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Alerts
  2. Click 'Confirm' button
  3. Verify confirmation dialog appears with message
  4. Click OK button
  5. Verify confirmation message displays user choice

**Expected Results:**
  - Confirm dialog appears with expected message
  - OK button returns 'true' result
  - Confirmation message shows 'OK' was selected

#### 3.5. Alert - Confirm Alert with Cancel action

**File:** `tests/demoqa/alerts-frames/alert-confirm-cancel.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Alerts
  2. Click 'Confirm' button
  3. Verify confirmation dialog appears
  4. Click Cancel button
  5. Verify cancellation message displays user choice

**Expected Results:**
  - Confirm dialog appears with expected message
  - Cancel button returns 'false' result
  - Confirmation message shows 'Cancel' was selected

#### 3.6. Alert - Prompt Alert with text entry

**File:** `tests/demoqa/alerts-frames/alert-prompt.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Alerts
  2. Click 'Prompt' button
  3. Verify prompt dialog appears with input field
  4. Enter text: 'Test Automation'
  5. Click OK button
  6. Verify entered text appears in confirmation message

**Expected Results:**
  - Prompt dialog opens with input field
  - User can type text into prompt field
  - Entered text is captured and displayed on page

#### 3.7. Frames - Single Frame content loading

**File:** `tests/demoqa/alerts-frames/frames-single.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Frames
  2. Verify frame with content is displayed
  3. Switch focus to the frame
  4. Identify content within frame (heading, text)
  5. Verify frame content matches expected text

**Expected Results:**
  - Frame is loaded and accessible
  - Content within frame is readable
  - Frame content displays expected heading/text

#### 3.8. Nested Frames - Multiple Frame levels

**File:** `tests/demoqa/alerts-frames/nested-frames.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Nested Frames
  2. Identify parent frame
  3. Identify nested child frames within parent
  4. Switch focus to parent frame
  5. Read content in parent frame
  6. Switch focus to child frame
  7. Read content in child frame
  8. Verify both levels of content are accessible

**Expected Results:**
  - Parent frame is accessible and contains content
  - Child frame exists within parent frame
  - Both parent and child frame content is readable

#### 3.9. Modal Dialogs - Small Modal open and close

**File:** `tests/demoqa/alerts-frames/modal-small.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Modal Dialogs
  2. Click 'Small Modal' button
  3. Verify small modal dialog appears with content
  4. Click 'Close' button in modal
  5. Verify modal closes and main page is visible

**Expected Results:**
  - Small modal opens with expected size
  - Modal contains close button
  - Clicking close removes modal from page

#### 3.10. Modal Dialogs - Large Modal interaction

**File:** `tests/demoqa/alerts-frames/modal-large.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Modal Dialogs
  2. Click 'Large Modal' button
  3. Verify large modal dialog appears
  4. Verify modal can be scrolled if content exceeds viewport
  5. Click 'Close' button
  6. Verify modal closes

**Expected Results:**
  - Large modal opens and fills significant viewport space
  - Modal content is scrollable if necessary
  - Close button removes modal from display

#### 3.11. Modal Dialogs - Close button and overlay click handling

**File:** `tests/demoqa/alerts-frames/modal-close-behavior.spec.js`

**Steps:**
  1. Navigate to DemoQA Alerts, Frame & Windows > Modal Dialogs
  2. Open any modal
  3. Verify close button is visible
  4. Attempt to click outside modal (on overlay)
  5. Verify modal closes only when close button is clicked (not on overlay click)

**Expected Results:**
  - Modal remains open when overlay is clicked
  - Only close button removes modal from page
  - Modal interaction is controlled and predictable

### 4. Widgets Module - Advanced UI Components Testing

**Seed:** `tests/seed.spec.js`

#### 4.1. Accordion - Single panel expand and collapse

**File:** `tests/demoqa/widgets/accordion-single.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Accordion
  2. Verify accordion with multiple panels is displayed
  3. Click first accordion panel header
  4. Verify first panel expands and shows content
  5. Click same panel header again
  6. Verify first panel collapses

**Expected Results:**
  - Accordion panel expands on click
  - Content is displayed in expanded panel
  - Panel collapses on second click
  - Animation is smooth

#### 4.2. Accordion - Multiple panels toggle

**File:** `tests/demoqa/widgets/accordion-multiple.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Accordion
  2. Click first panel header to expand
  3. Verify first panel is expanded
  4. Click second panel header to expand
  5. Verify second panel expands (first may collapse or stay expanded)
  6. Verify content of both panels is accessible

**Expected Results:**
  - Multiple panels can be interacted with
  - Panel content changes based on which is selected
  - Accordion displays correct content for each panel

#### 4.3. Autocomplete - Type and select suggestion

**File:** `tests/demoqa/widgets/autocomplete-select.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Autocomplete
  2. Click autocomplete input field
  3. Type 'Red'
  4. Verify suggestions dropdown appears with matching options
  5. Click 'Red' from suggestions
  6. Verify 'Red' is selected and appears in field

**Expected Results:**
  - Autocomplete field accepts input
  - Suggestions list appears based on typed text
  - Selecting suggestion populates the field correctly

#### 4.4. Autocomplete - Multiple value selection

**File:** `tests/demoqa/widgets/autocomplete-multi.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Autocomplete (if multi-select variant exists)
  2. Select multiple color values by typing and selecting
  3. Verify each selection appears as a chip/tag
  4. Verify ability to delete individual selections by clicking X
  5. Verify remaining selections persist

**Expected Results:**
  - Multiple values can be selected in autocomplete
  - Each selection shows as removable chip/tag
  - Deleting removes specific value from selection

#### 4.5. Slider - Move slider to specific position

**File:** `tests/demoqa/widgets/slider-move.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Slider
  2. Identify slider component
  3. Drag slider thumb to 50% position
  4. Verify slider position updates visually
  5. Verify value display shows position change

**Expected Results:**
  - Slider thumb moves smoothly
  - Position value updates in real-time
  - Slider displays correct percentage

#### 4.6. Slider - Verify value range boundaries

**File:** `tests/demoqa/widgets/slider-boundary.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Slider
  2. Drag slider to minimum value (0)
  3. Verify value displays minimum
  4. Drag slider to maximum value (100)
  5. Verify value displays maximum

**Expected Results:**
  - Slider respects minimum boundary
  - Slider respects maximum boundary
  - Values at boundaries display correctly

#### 4.7. Progress Bar - Observe progress increment

**File:** `tests/demoqa/widgets/progressbar-increment.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Progress Bar
  2. Click 'Start' button to begin progress
  3. Observe progress bar filling
  4. Wait for progress to complete or stop at 100%
  5. Verify completion message if applicable

**Expected Results:**
  - Progress bar initializes at 0%
  - Bar fills smoothly over time
  - Reaches 100% or expected maximum
  - Completion is indicated visually or with message

#### 4.8. Progress Bar - Reset functionality

**File:** `tests/demoqa/widgets/progressbar-reset.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Progress Bar
  2. Click 'Start' to begin progress
  3. After partial progress, click 'Reset'
  4. Verify progress bar returns to 0%

**Expected Results:**
  - Reset button is available during progress
  - Clicking reset returns bar to initial state

#### 4.9. Tabs - Navigate between tabs

**File:** `tests/demoqa/widgets/tabs-navigation.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Tabs
  2. Verify multiple tabs are visible (What, Origin, Use, More)
  3. Click 'What' tab
  4. Verify 'What' content displays
  5. Click 'Origin' tab
  6. Verify 'Origin' content displays and 'What' content is hidden

**Expected Results:**
  - Multiple tabs are available
  - Clicking tab displays associated content
  - Previous tab content is hidden
  - Tab switching works correctly

#### 4.10. Tabs - All tabs contain content

**File:** `tests/demoqa/widgets/tabs-all-content.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Tabs
  2. Click each tab (What, Origin, Use, More)
  3. Verify each tab displays different content
  4. Verify no tab is empty or throws error

**Expected Results:**
  - All tabs have content
  - Each tab displays unique information
  - Tab content loads without error

#### 4.11. Tool Tip - Hover to show tooltip

**File:** `tests/demoqa/widgets/tooltip-hover.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Tool Tips
  2. Hover over button or element with tooltip
  3. Wait for tooltip to appear
  4. Verify tooltip text appears near hovered element
  5. Move mouse away
  6. Verify tooltip disappears

**Expected Results:**
  - Tooltip appears on hover
  - Tooltip displays expected text
  - Tooltip disappears when mouse moves away

#### 4.12. Tool Tip - Tooltip positioning

**File:** `tests/demoqa/widgets/tooltip-position.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Tool Tips
  2. Hover over element to reveal tooltip
  3. Verify tooltip appears in expected position (above, below, or side)
  4. Verify tooltip does not overlap with hovered element

**Expected Results:**
  - Tooltip appears in expected position
  - Tooltip text is readable and visible
  - Positioning is consistent across elements

#### 4.13. Menu - Navigate main menu items

**File:** `tests/demoqa/widgets/menu-main.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Menu
  2. Verify main menu items are visible
  3. Hover over main menu item to reveal submenu
  4. Click submenu item
  5. Verify appropriate action or navigation occurs

**Expected Results:**
  - Main menu items are accessible
  - Submenu appears on hover
  - Menu navigation works as expected

#### 4.14. Date Picker - Select date and verify

**File:** `tests/demoqa/widgets/date-picker-select.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Date Picker
  2. Click date input field
  3. Verify date picker calendar appears
  4. Select a specific date (e.g., 15th of current month)
  5. Verify selected date appears in input field

**Expected Results:**
  - Date picker calendar opens on field click
  - Calendar displays dates for current month
  - Selecting date populates input field
  - Date format is consistent

#### 4.15. Date Picker - Month and year navigation

**File:** `tests/demoqa/widgets/date-picker-nav.spec.js`

**Steps:**
  1. Navigate to DemoQA Widgets > Date Picker
  2. Open date picker calendar
  3. Click next/previous month button
  4. Verify calendar shows different month
  5. Click year dropdown/navigation
  6. Verify year can be changed
  7. Select date from different month/year

**Expected Results:**
  - Month navigation works forward and backward
  - Year navigation is available
  - Selecting dates from different periods works correctly

### 5. Interactions Module - User Action Testing

**Seed:** `tests/seed.spec.js`

#### 5.1. Sortable - Drag and drop list items

**File:** `tests/demoqa/interactions/sortable-dragdrop.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Sortable
  2. Identify list with sortable items
  3. Drag 'One' item down below 'Two'
  4. Verify list order changes visually
  5. Drag item back to original position
  6. Verify order is restored

**Expected Results:**
  - Sortable list items can be dragged
  - Order changes reflect drag action
  - Drag and drop is smooth and intuitive

#### 5.2. Sortable - Tab switching within sortable

**File:** `tests/demoqa/interactions/sortable-tabs.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Sortable
  2. Switch to 'Grid' tab if available
  3. Verify items are sortable in grid view
  4. Drag grid items to rearrange

**Expected Results:**
  - Grid layout displays sortable items
  - Sorting works in grid view
  - Tab switching maintains functionality

#### 5.3. Selectable - Click to select single item

**File:** `tests/demoqa/interactions/selectable-single.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Selectable
  2. Click 'One' item
  3. Verify 'One' is highlighted/selected
  4. Click 'Two' item
  5. Verify 'Two' is now selected and 'One' is deselected

**Expected Results:**
  - Items can be selected by clicking
  - Only one item is selected at a time
  - Selecting new item deselects previous

#### 5.4. Selectable - Multiple item selection with Ctrl/Cmd

**File:** `tests/demoqa/interactions/selectable-multi.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Selectable
  2. Click 'One'
  3. Hold Ctrl (or Cmd) and click 'Two'
  4. Hold Ctrl and click 'Three'
  5. Verify all three items remain selected with highlighting

**Expected Results:**
  - Multiple items can be selected with Ctrl+Click
  - All selected items show highlighting
  - Selection persists for all chosen items

#### 5.5. Resizable - Drag resize handle to change size

**File:** `tests/demoqa/interactions/resizable-drag.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Resizable
  2. Identify resizable box with resize handle
  3. Drag resize handle to make box larger
  4. Verify box dimensions increase
  5. Drag handle to make box smaller
  6. Verify box dimensions decrease

**Expected Results:**
  - Resize handle is available
  - Dragging handle changes box size
  - Size changes are reflected visually

#### 5.6. Resizable - Verify size constraints

**File:** `tests/demoqa/interactions/resizable-constraints.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Resizable
  2. Attempt to drag handle beyond maximum size
  3. Verify resize respects maximum size constraint
  4. Attempt to drag to minimum size
  5. Verify resize respects minimum size constraint

**Expected Results:**
  - Box has maximum size limit
  - Box has minimum size limit
  - Constraints prevent over/under sizing

#### 5.7. Droppable - Drag item from source to drop area

**File:** `tests/demoqa/interactions/droppable-simple.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Droppable
  2. Locate draggable item (usually on left)
  3. Locate drop area (usually on right)
  4. Drag item to drop area
  5. Verify item appears in drop area or success message shows

**Expected Results:**
  - Item can be dragged from source
  - Drop area accepts dropped item
  - Success message or visual change confirms drop

#### 5.8. Droppable - Verify non-accept behavior

**File:** `tests/demoqa/interactions/droppable-revert.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Droppable (Revert Draggable section if available)
  2. Drag item over drop area but don't release
  3. Release drag outside drop area
  4. Verify item returns to original position

**Expected Results:**
  - Item snaps back if dropped outside area
  - Revert animation shows item returning

#### 5.9. Droppable - Accept specific items

**File:** `tests/demoqa/interactions/droppable-accept.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Droppable (Accept tab if available)
  2. Attempt to drag non-acceptable item to drop area
  3. Verify item cannot be dropped or reverts
  4. Attempt to drag acceptable item
  5. Verify item is accepted

**Expected Results:**
  - Drop area only accepts designated items
  - Non-accepted items cannot be dropped
  - Drop area filtering works correctly

#### 5.10. Draggable - Move element with drag

**File:** `tests/demoqa/interactions/draggable-move.spec.js`

**Steps:**
  1. Navigate to DemoQA Interactions > Draggable
  2. Locate draggable element
  3. Drag element to new position
  4. Verify element position changes on page

**Expected Results:**
  - Element can be dragged freely
  - Position updates reflect drag action
  - Element does not snap back or constrain incorrectly

### 6. Book Store Application Module - E-Commerce Application Testing

**Seed:** `tests/seed.spec.js`

#### 6.1. Book Store - Login with valid credentials

**File:** `tests/demoqa/bookstore/login-valid.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Click Login button
  3. Enter username: 'demouser'
  4. Enter password: 'Demouser@123'
  5. Click Login button
  6. Verify user dashboard or home page displays with username

**Expected Results:**
  - Login page is accessible
  - Form accepts username and password
  - Login succeeds with valid credentials
  - Dashboard displays post-login

#### 6.2. Book Store - Login validation with invalid password

**File:** `tests/demoqa/bookstore/login-invalid-password.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Click Login button
  3. Enter valid username: 'demouser'
  4. Enter invalid password: 'WrongPassword123'
  5. Click Login button
  6. Verify error message appears

**Expected Results:**
  - Invalid password is rejected
  - Error message appears on login page
  - User remains on login page

#### 6.3. Book Store - User registration

**File:** `tests/demoqa/bookstore/register-new-user.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Click Register button
  3. Fill First Name: 'Test'
  4. Fill Last Name: 'User'
  5. Fill Email: 'testuser@example.com'
  6. Fill Password: 'TestPassword@123'
  7. Confirm Password: 'TestPassword@123'
  8. Click Register button
  9. Verify registration success message or login page

**Expected Results:**
  - Registration form displays all required fields
  - Password and confirm password fields match validation works
  - Registration succeeds with valid data
  - User can proceed to login

#### 6.4. Book Store - View book list and details

**File:** `tests/demoqa/bookstore/view-book-list.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Login with valid credentials or view as guest
  3. Verify book list displays with multiple books
  4. Click on a book title
  5. Verify book details page opens with description, price, and other info

**Expected Results:**
  - Book list loads with multiple items
  - Each book shows title, author, and thumbnail
  - Clicking book navigates to details page
  - Details page contains complete book information

#### 6.5. Book Store - Search functionality

**File:** `tests/demoqa/bookstore/search-books.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Click search field or locate search box
  3. Type book search term: 'Git'
  4. Verify search results filter to matching books
  5. Verify non-matching books are removed from list

**Expected Results:**
  - Search field accepts input
  - Results filter based on search term
  - Only matching books display in results

#### 6.6. Book Store - Add book to collection

**File:** `tests/demoqa/bookstore/add-to-collection.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Login with valid credentials
  3. View book list
  4. Click 'Add to Collection' button on a book
  5. Verify book is added (success message or visual confirmation)
  6. Navigate to collection/wishlist
  7. Verify added book appears in collection

**Expected Results:**
  - Add to collection button is available for logged-in users
  - Book is successfully added
  - Book appears in user collection/wishlist

#### 6.7. Book Store - Remove book from collection

**File:** `tests/demoqa/bookstore/remove-from-collection.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Login and navigate to collection
  3. Verify books are listed in collection
  4. Click 'Remove' or delete button on a book
  5. Verify book is removed from collection
  6. Verify count of books in collection decreases

**Expected Results:**
  - Remove button is available for collection books
  - Book is successfully removed
  - Collection count updates correctly

#### 6.8. Book Store - Pagination in book list

**File:** `tests/demoqa/bookstore/pagination.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. View book list
  3. Verify pagination controls appear at bottom
  4. Click 'Next' to view next page
  5. Verify different books load on new page
  6. Click 'Previous' to return to first page
  7. Verify original books reappear

**Expected Results:**
  - Pagination controls are available
  - Pages load different book sets
  - Navigation between pages works smoothly

#### 6.9. Book Store - Sort book list by criteria

**File:** `tests/demoqa/bookstore/sort-books.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Locate sort dropdown or options
  3. Select 'Title' sort option
  4. Verify books are sorted alphabetically by title
  5. Select 'Price' sort option
  6. Verify books are sorted by price (ascending or descending)

**Expected Results:**
  - Sort options are available
  - Books reorder based on selected criteria
  - Sort persists through page navigation

#### 6.10. Book Store - Filter books by category

**File:** `tests/demoqa/bookstore/filter-by-category.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Locate category filter or sidebar
  3. Click on specific category (e.g., 'Programming')
  4. Verify book list updates to show only selected category books

**Expected Results:**
  - Category filters are available
  - Selecting category filters results correctly
  - Only relevant books display

#### 6.11. Book Store - Logout functionality

**File:** `tests/demoqa/bookstore/logout.spec.js`

**Steps:**
  1. Navigate to DemoQA Book Store Application
  2. Login with valid credentials
  3. Click Logout button or menu option
  4. Verify user is logged out and returned to login page
  5. Verify previous user data is no longer accessible

**Expected Results:**
  - Logout button is accessible from dashboard
  - Logout clears user session
  - Login page displays after logout
  - Collection/personal data is no longer visible
