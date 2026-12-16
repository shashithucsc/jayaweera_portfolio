export interface Section {
  id: string;
  label: string;
  title: string;
}

export interface Part extends Section {
  sections: Section[];
}

/* Single source for the headings: the page and the contents list both read from here. */
export const parts: [Part, Part, Part, Part] = [
  {
    id: 'part-1',
    label: 'Part 1:',
    title: 'Core Automation Theory (Explained Simply)',
    sections: [
      { id: 'why-automation', label: '1.', title: 'Why Do Companies Use UI Test Automation?' },
      { id: 'why-playwright', label: '2.', title: 'Why Playwright?' },
      {
        id: 'page-object-model',
        label: '3.',
        title: 'The Page Object Model (POM) — Your #1 Interview Topic',
      },
      { id: 'locators', label: '4.', title: 'How Playwright Finds Elements (Locators)' },
    ],
  },
  {
    id: 'part-2',
    label: 'Part 2:',
    title: 'Walking Through Your Current Repository',
    sections: [
      { id: 'folder-map', label: '1.', title: 'The Folder Map' },
      { id: 'how-a-test-runs', label: '2.', title: 'How a Test Runs Step-by-Step' },
      { id: 'commands', label: '3.', title: 'Handy Terminal Commands Cheat Sheet' },
    ],
  },
  {
    id: 'part-3',
    label: 'Part 3:',
    title: 'Your Hands-On Exercises (Time to Practice!)',
    sections: [
      { id: 'tool-setup', label: 'Before You Start:', title: 'Quick Tool Setup' },
      {
        id: 'exercise-1',
        label: 'Exercise 1:',
        title: 'Clone the Repo, Watch It Run & Break Something on Purpose!',
      },
      {
        id: 'exercise-2',
        label: 'Exercise 2:',
        title: 'Write Your Own Code (Product Details & Logout Tests)',
      },
      { id: 'exercise-3', label: 'Exercise 3:', title: 'Update Your HTML Report Screenshot & README' },
      {
        id: 'exercise-4',
        label: 'Exercise 4:',
        title: 'Push Your Work & Watch GitHub Actions Run in the Cloud',
      },
    ],
  },
  {
    id: 'part-4',
    label: 'Part 4:',
    title: 'Interview Cheat Sheet (Speak Like a Pro)',
    sections: [],
  },
];

/* [branch characters, file name, comment] */
export const folderTree: [string, string, string?][] = [
  ['', 'playwright-automation-practice/'],
  ['├── ', '.github/workflows/'],
  ['│   └── ', 'playwright.yml', '# Your cloud robot: runs tests automatically on every Git push'],
  ['├── ', 'docs/', '# Project guides and learning documentation'],
  ['├── ', 'pages/', '# Page Object classes (Locators + Reusable Actions)'],
  ['│   ├── ', 'LoginPage.js'],
  ['│   ├── ', 'InventoryPage.js'],
  ['│   └── ', 'CheckoutPage.js'],
  ['├── ', 'tests/', '# Test files (Test Scenarios + Assertions)'],
  ['│   ├── ', 'login.spec.js', '# TC_AUTO_01 to TC_AUTO_04 (Login & Error Checks)'],
  ['│   └── ', 'e2e-purchase.spec.js', '# TC_AUTO_05 to TC_AUTO_07 (Sorting, Cart & Checkout)'],
  ['├── ', 'playwright.config.js', '# The control center: sets browsers, retries, and reports'],
  ['├── ', 'package.json', '# Lists project dependencies (@playwright/test)'],
  ['├── ', 'playwright-report-results.png', '# Visual screenshot proof of your passing HTML report'],
  ['└── ', 'README.md', '# The front-page documentation shown on your GitHub'],
];

export const inventoryPageCode = `class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItemPrices = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    // New locators added by Devindi for product details and side menu logout
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.detailItemPrice = page.locator('.inventory_details_price');
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async addProductToCart(productSlug) {
    await this.page.locator(\`[data-test="add-to-cart-\${productSlug}"]\`).click();
  }

  async removeProductFromCart(productSlug) {
    await this.page.locator(\`[data-test="remove-\${productSlug}"]\`).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async openProductDetails(productName) {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };`;

export const navigationSpecCode = `const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test.describe('Product Details & Session Logout Suite', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('TC_AUTO_08: User can view product detail page and navigate back', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(page).toHaveURL(/.*inventory-item.html/);
    await expect(inventoryPage.detailItemPrice).toHaveText('$29.99');

    await inventoryPage.backToProductsButton.click();
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('TC_AUTO_09: User can log out securely via side navigation menu', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});`;

export const commitCode = `git add .
git commit -m "Add product details navigation and logout test cases (TC_AUTO_08, TC_AUTO_09)"
git push -u origin feat/product-details-and-logout`;
