// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Комплексний набір тестів для AcademyBugs.com', () => {
  // ТЕСТ #1: Успішний перехід на сторінку товару "DNK Yellow Shoes"
  test('TC-01: Перевірка успішного переходу на сторінку товару DNK Yellow Shoes', async ({ page }) => {
    await page.goto('/find-bugs/');
    await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();
    const pageTitle = page.locator('h1').first();
    await expect(pageTitle).toContainText('DNK Yellow Shoes');
  });

  // ТЕСТ #2: Додавання товару "Blue Tshirt" у кошик
  test('TC-02: Перевірка додавання товару Blue Tshirt в кошик', async ({ page }) => {
    await page.goto('/store/blue-tshirt/');
    await page.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(page).toHaveURL(/.*my-cart/);
    const productInCart = page.getByRole('link', { name: 'Blue Tshirt' }).first();
    await expect(productInCart).toBeVisible();
  });

  // ТЕСТ #3: Перевірка відображення каталогу товарів та заголовка сторінки
  test('TC-03: Перевірка завантаження сторінки каталогу Find Bugs', async ({ page }) => {
    await page.goto('/find-bugs/');
    await expect(page).toHaveTitle(/Find Bugs/i);
    await expect(page.getByRole('link', { name: 'DNK Yellow Shoes' }).first()).toBeVisible();
  });

  // ТЕСТ #4: Перехід на сторінку товару "Dark Grey Jeans" та перевірка наявності кнопки ADD TO CART
  test('TC-04: Перевірка сторінки товару Dark Grey Jeans та кнопки додавання до кошика', async ({ page }) => {
    await page.goto('/store/dark-grey-jeans/');
    await expect(page.locator('h1').first()).toContainText('Dark Grey Jeans');
    await expect(page.getByRole('button', { name: 'ADD TO CART' })).toBeVisible();
  });
});
