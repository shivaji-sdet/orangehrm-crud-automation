# OrangeHRM CRUD Automation

Playwright + TypeScript automation for CRUD operations on the OrangeHRM demo app.

## What's Tested

- **Create** – Add new employee, verify redirect to Personal Details page
- **Read** – Search by employee ID, confirm record appears in the list
- **Update** – Edit first/last name, verify success toast and updated name
- **Delete** – Delete the employee, confirm "No Records Found" after re-search

## Tech Stack

- Playwright
- TypeScript
- Page Object Model (POM)

## Project Structure

```
tests/
  pages/
    LoginPage.ts          # login helper
    PIMPage.ts            # all PIM module interactions
  employee-crud.spec.ts   # main test file
playwright.config.ts
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# headless
npx playwright test

# with browser visible
npx playwright test --headed

# open HTML report
npx playwright show-report
```

## Credentials

- Username: `Admin`
- Password: `admin123`

Employee IDs are generated using a timestamp suffix per run, so tests don't conflict across multiple runs.
