import { test, expect } from '@playwright/test';

test.describe('Gold Land Website', () => {
  const pages = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
    { name: 'Operations', url: '/operations' },
    { name: 'Technology', url: '/technology' },
    { name: 'Governance', url: '/governance' },
    { name: 'Contact', url: '/contact' },
  ];

  for (const page of pages) {
    test(`should display the ${page.name} page`, async ({ page: playwrightPage }) => {
      await playwrightPage.goto(page.url);
      await expect(playwrightPage).toHaveScreenshot(`${page.name.toLowerCase()}.png`);
    });
  }
});
