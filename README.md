# Assignment 1 - Playwright Test Suite

## How to Run This Project

### Step 1: Install Dependencies
Open a terminal in the project folder and run:
```bash
npm install
```

### Step 2: Run Tests in Headless Mode
To run all tests without opening a browser window:
```bash
npm test
```

### Step 3: Run Tests in Headed Mode (Optional)
To run tests with a visible browser window for debugging:
```bash
npm run head
```

### Step 4: View Test Results
After tests complete, an HTML report will be generated. Open it by running:
```bash
npx playwright show-report
```

## What This Project Does
This project contains automated tests using Playwright, a modern browser automation framework. The tests validate functionality by running in a headless or headed browser environment.

## Project Structure
- `tests/` - Contains all test files (.spec.ts files)
- `playwright.config.ts` - Configuration for Playwright
- `playwright-report/` - Generated HTML test reports
- `test-results/` - Detailed test failure information
