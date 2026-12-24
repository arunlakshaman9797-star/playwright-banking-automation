# Playwright Banking UI and API Automation Framework

A test automation framework demonstrating **banking application UI testing and REST API testing** using Playwright and JavaScript.

## Project Overview

This project demonstrates automation of a public demo banking application using Playwright.

It includes:

1. UI automation of the ParaBank demo application.
2. REST API automation using JSONPlaceholder as a mock API service.

The framework uses the Page Object Model (POM) for UI automation and Playwright's APIRequestContext for API testing.

**Banking demo application:** https://parabank.parasoft.com/parabank/index.htm

**Mock API service:** https://jsonplaceholder.typicode.com/

> Note: The API tests use JSONPlaceholder as a separate mock REST API. They do not test ParaBank's internal banking APIs or real banking transactions.

## Technology Stack

- JavaScript
- Playwright Test
- Node.js
- Page Object Model (POM)
- Playwright APIRequestContext
- dotenv
- Chromium
- Git and GitHub
- GitHub Actions

## Framework Structure

```text
playwright-banking-automation/
│
├── data/
│   └── bankingData.js
│
├── pages/
│   └── BankingHomePage.js
│
├── tests/
│   ├── banking-ui.spec.js
│   └── banking-api.spec.js
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## UI Automation Scenarios

The ParaBank demo application is used for the following UI tests:

- Verify the banking homepage loads successfully.
- Verify username and password fields are displayed.
- Verify the login button is available.
- Verify invalid login displays an error message.
- Verify the registration link is available.

## API Automation Scenarios

JSONPlaceholder is used to demonstrate REST API automation.

### GET Request
- Send a GET request to retrieve a post.
- Verify HTTP status code.
- Validate the response ID.
- Validate the user ID.
- Verify the response title is populated.

### POST Request
- Send a POST request with test data.
- Verify HTTP status code 201.
- Validate the response title.
- Validate the response body.
- Validate the user ID.

## Framework Features

- Page Object Model for UI test maintainability.
- Separate UI and API test suites.
- APIRequestContext for REST API testing.
- Centralised test data management.
- Environment-based URL configuration.
- Playwright assertions and auto-waiting.
- Parallel test execution.
- Screenshot, video and trace capture on test failure.
- HTML test reporting.
- GitHub Actions CI workflow.

## Prerequisites

Install the following:

- Node.js LTS
- npm
- Visual Studio Code (recommended)

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/playwright-banking-automation.git
```

Navigate to the project:

```bash
cd playwright-banking-automation
```

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

Create a `.env` file in the project root:

```env
BASE_URL=https://parabank.parasoft.com/parabank/index.htm
API_BASE_URL=https://jsonplaceholder.typicode.com
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Open the HTML report:

```bash
npm run report
```

## Test Reports and Debugging

Playwright generates an HTML report containing test execution results.

The configured framework can also capture:

- Screenshots on failure.
- Videos on failure.
- Execution traces for debugging.

## CI/CD Integration

GitHub Actions is configured to execute the automation suite on:

- Push to the main branch.
- Pull requests targeting the main branch.
- Manual workflow execution.

Test reports and execution results are uploaded as workflow artifacts.

## Future Enhancements

- Reusable Playwright fixtures.
- Cross-browser testing.
- API response schema validation.
- Reusable API client utilities.
- Authentication and session management.
- Data-driven UI and API testing.
- Multiple environment support.
- Enhanced logging and reporting.

## Disclaimer

ParaBank is a public demo banking application used for learning and testing. JSONPlaceholder is a separate mock API service. No real banking data, accounts or transactions are used in this project.

---

**Author:** YOUR NAME

**Focus:** QA Automation | Playwright | JavaScript | UI Testing | API Testing