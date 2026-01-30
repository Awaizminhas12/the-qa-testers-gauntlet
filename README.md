# The QA Tester's Gauntlet

A comprehensive, multi-page QA practice hub built with HTML5, CSS3, and Vanilla JavaScript. This project is specifically designed for automation engineers and QA professionals to practice web scraping, test automation, and interaction testing.

## Overview

The QA Tester's Gauntlet provides four distinct pages, each with unique challenges and interactive elements designed to test various aspects of web automation tools like Selenium, Playwright, Cypress, and Puppeteer.

## Features

- **All interactive elements have `id`, `name`, and `data-testid` attributes** for easy automation
- Clean, card-based CSS layout with distinct borders
- Responsive design that works across all device sizes
- Built entirely with vanilla HTML5, CSS3, and JavaScript (no frameworks required for the practice pages)
- Comprehensive test scenarios for automation practice

## Pages

### 1. Dashboard (`/index.html`)

**Test Execution Logs Table**
- 10 rows of test execution data
- Status indicators (Pass/Fail/Skipped)
- Runtime metrics
- Interactive "Logs" buttons that trigger alerts

**The Hover Gallery**
- 6 interactive cards with hover effects
- Cards 1-3: Change background color and reveal "Download Report" buttons on hover
- Cards 4-6: Display CSS tooltips with unique ID strings on hover

**Redirect Challenge**
- Login button with 2-second countdown timer
- Visual countdown display
- Automatic redirect to external site
- Tests automation's ability to handle timed events and redirects

### 2. The Form Factory (`/forms.html`)

A comprehensive form with **15+ input types**:

**Text & Email Inputs:**
- Full Name (text)
- Username (text)
- Email Address (email)
- Password (password)
- Phone Number (tel)
- Website URL (url)
- API Key (number)

**Selection Inputs:**
- Country (dropdown select)
- Timezone (multi-select)

**Logic Inputs:**
- Account Tier (3 radio buttons: Free, Pro, Enterprise)
- Notification Preferences (5 checkboxes)

**Specialized Inputs:**
- Experience Level (range slider 0-100)
- Favorite Color (color picker)
- Date of Birth (date)
- Preferred Start Time (time)
- Profile Picture (file upload)

**Text Area:**
- Bio section with 200-character limit
- Real-time character counter

**Automation Challenge:**
- Submit button is disabled until at least 3 checkboxes are selected
- Upon successful submission, form hides and displays a success message with a unique UUID
- Perfect for testing conditional logic and form validation

### 3. Dynamic Events (`/interactive.html`)

**The Waiter**
- "Start Test" button initiates 5-second progress bar
- Progress updates every 50ms with percentage display
- "Download Results" button appears only after 100% completion
- Tests wait conditions and dynamic element visibility

**The Counter Trio**

1. **Standard Counter:** Basic increment/decrement functionality
2. **Reset at 10:** Automatically resets to 0 when reaching 10
3. **Hidden Value:** Updates both visible display and a hidden input field

**The Shadow Box**
- Content encapsulated within Shadow DOM
- Tests automation tool's ability to pierce shadow roots
- Contains hidden data attributes inside shadow boundary

**Dynamic Content Generator**
- Add Element button creates new DOM elements dynamically
- Each element has unique ID, timestamp, and data attributes
- Clear All button removes all generated elements
- Tests handling of dynamically generated content

### 4. The Data Vault (`/data-vault.html`)

**Test Case Pagination**
- 20 test cases displayed 5 at a time
- Previous/Next navigation buttons
- Page indicator (Page X of 4)
- JavaScript-based pagination without page refresh
- Each item contains visible title and hidden metadata attributes

**Metadata Scraping Challenge**
- Items with hidden `data-internal-id` attributes
- Hidden `data-priority` attributes (high, medium, low, critical)
- Hidden `data-category` attributes
- Tests ability to extract non-visible data attributes

**Infinite Scroll**
- Scroll container with initial 5 log entries
- Automatically loads 5 more entries when scrolling to bottom
- Loading indicator displays during fetch
- Each entry has unique ID, timestamp, and log type
- Tests scroll event handling and dynamic content loading

## Technical Details

### Attribute Standards

Every interactive element includes:
- `id`: Unique identifier
- `name`: Element name attribute
- `data-testid`: Test automation identifier

Example:
```html
<button id="submit-btn" name="submit-btn" data-testid="submit-btn">
  Submit
</button>
```

### File Structure

```
public/
├── index.html          # Dashboard page
├── forms.html          # The Form Factory
├── interactive.html    # Dynamic Events
├── data-vault.html     # The Data Vault
├── styles.css          # Shared stylesheet
├── dashboard.js        # Dashboard functionality
├── forms.js            # Form validation and submission
├── interactive.js      # Interactive elements logic
└── data-vault.js       # Pagination and infinite scroll
```

## Getting Started

### Development

```bash
npm install
npm run dev
```

The landing page will be available at `http://localhost:5173/`

Access individual pages at:
- `http://localhost:5173/index.html` - Dashboard
- `http://localhost:5173/forms.html` - The Form Factory
- `http://localhost:5173/interactive.html` - Dynamic Events
- `http://localhost:5173/data-vault.html` - The Data Vault

### Production Build

```bash
npm run build
npm run preview
```

## Automation Testing Use Cases

### Selenium/WebDriver
- Practice locating elements using ID, name, CSS selectors, and XPath
- Test explicit and implicit waits with timed elements
- Handle alerts and popups
- Work with form submissions and validation

### Playwright/Puppeteer
- Practice page navigation and routing
- Test shadow DOM piercing capabilities
- Handle dynamic content and infinite scroll
- Extract data attributes for scraping

### Cypress
- Practice custom commands and assertions
- Test user interactions and state changes
- Handle async operations and loading states
- Work with iframes and shadow DOM

## License

MIT License - Feel free to use this project for learning and practice purposes.
