import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // const username = page.locator('[id="username"]');
  // const email = page.locator('[role=textbox][placeholder="Enter your male"]');
  // const btn = page.locator('[id="submit-order"]');
  //
  // await username.fill('12345')
  // await email.fill('sdkljskj@email.com')
  // await expect(btn).toBeEnabled();


  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  const link = page.getByRole('link', { name: 'Get started' });
  await link.click();

  // await page.waitForTimeout(5000);

  // Expects page to have a heading with the name of Installation.
  const heading = page.getByRole('heading', { name: 'Installation' })
  await expect(heading).toBeVisible();
});

test('page contains GitHub link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const gitHubLink = page.getByRole('link', { name: 'GitHub repository' });
  await expect(gitHubLink).toBeVisible();
})

test('page contains Discord link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const discordLink = page.getByRole('link', { name: 'Discord server' });
  await expect(discordLink).toBeVisible();
  })

test('page contains Dark theme toggle', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const darkThemeToggle = page.locator('button[aria-label*="dark and light"]');
  await expect(darkThemeToggle).toBeVisible();
})