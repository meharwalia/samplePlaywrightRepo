# SauceDemo Playwright Framework

A production-grade **Playwright TypeScript** test automation framework for [SauceDemo (Swag Labs)](https://www.saucedemo.com) — the canonical e-commerce demo site used for QA practice.

## Features

- **Page Object Model (POM)** — every page extends `BasePage`
- **Reusable components** — `BurgerMenuComponent`, `CartIconComponent`, `DropdownComponent`, `ErrorMessageComponent`
- **Centralised fixtures** — single `testFixtures.ts` wires up all page objects and API clients
- **API layer** — `BaseApiRequest` + per-domain `apiClient`, `apiList`, `contextPath`, `payloads`
- **Enums & constants** — zero hardcoded strings in tests
- **Cross-browser** — Chromium, Firefox, WebKit
- **CI-ready** — retries, parallel workers, HTML report

---

## Folder Structure

```
src/
├── @types/              # Global TypeScript declarations
├── api/
│   ├── baseApiRequest.ts
│   ├── auth/            # Auth API domain
│   ├── products/        # Products API domain
│   ├── cart/            # Cart/Checkout API domain
│   └── services/        # Barrel re-exports
├── ui/
│   ├── constants/       # URLs, labels, test data
│   ├── enums/           # SortOption, UserType, Route, ErrorMessage …
│   ├── fixtures/        # Per-domain fixture extensions
│   ├── pages/
│   │   ├── basePage.ts
│   │   ├── components/  # BurgerMenu, CartIcon, Dropdown, ErrorMessage
│   │   ├── auth/        # LoginPage
│   │   ├── inventory/   # InventoryPage, ProductDetailPage
│   │   ├── cart/        # CartPage
│   │   └── checkout/    # CheckoutInfoPage, CheckoutOverviewPage, CheckoutCompletePage
│   └── utils/           # waitHelpers
├── tests/
│   ├── auth/            # login.spec.ts
│   ├── inventory/       # inventory.spec.ts
│   ├── cart/            # cart.spec.ts
│   ├── checkout/        # checkout.spec.ts
│   └── e2e/             # purchaseFlow.spec.ts, apiSmoke.spec.ts
├── testFixtures.ts      # Merged fixture (UI + API)
├── env.ts               # env var reader
└── env-config.ts        # Typed config object
```

---

## Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install

```bash
npm install
npx playwright install
```

### Configure

Copy `.env` and update credentials if needed (defaults match SauceDemo's public credentials):

```bash
cp .env .env.local
```

---

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests (headless, all browsers) |
| `npm run test:ui` | Run UI tests on Chromium only |
| `npm run test:headed` | Run with visible browser |
| `npm run test:debug` | Interactive debug mode |
| `npm run test:report` | Open last HTML report |

### Run a specific test file

```bash
npx playwright test src/tests/e2e/purchaseFlow.spec.ts
```

### Run a single test by title

```bash
npx playwright test -g "user can complete a full purchase"
```

---

## Test Users

| User | Username | Behaviour |
|---|---|---|
| Standard | `standard_user` | Normal flow |
| Locked | `locked_out_user` | Login blocked |
| Problem | `problem_user` | Broken images |
| Performance | `performance_glitch_user` | Slow login |
| Error | `error_user` | Random errors |
| Visual | `visual_user` | Visual differences |

All use password: `secret_sauce`

---

## Writing a New Test

1. Import `test` and `expect` from `../../testFixtures`.
2. Destructure the page object fixture you need.
3. Use `test.step()` for readability.
4. Never place assertions inside page objects.

```typescript
import { test, expect } from '../../testFixtures';
import { PRODUCTS } from '../../ui/constants';

test('my new test', async ({ authenticatedInventoryPage, cartPage }) => {
  await test.step('Add product', async () => {
    await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.ONESIE);
  });

  await test.step('Verify cart count', async () => {
    expect(await authenticatedInventoryPage.cartIcon.getCartCount()).toBe(1);
  });
});
```

---

## Architecture Decisions

- **BasePage** holds generic helpers (navigate, fill, click, getText, assertUrlContains) so page objects stay thin.
- **Components** (`BurgerMenuComponent`, `CartIconComponent`) are composed into pages, never extended.
- **Fixtures** use Playwright's `test.extend()` — no global state, fully parallel-safe.
- **API clients** extend `BaseApiRequest` for GET/POST/PUT/PATCH/DELETE with centralised error handling.
- **Enums** prevent typos in route paths, error messages, sort values, and user types.
