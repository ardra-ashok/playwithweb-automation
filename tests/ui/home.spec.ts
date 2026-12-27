import { test, expect } from '@playwright/test'
import { HomePage } from '../../pages/home.page'

test.describe('PlayWithWeb - Homepage Tests', () => {
  let homePage: HomePage

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page)
    await homePage.navigateToHomePage()
  })

  test('TC01 - Verify homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(/playwithweb\.com/)
  })

  test('TC02 - Verify homepage title', async ({ page }) => {
    await expect(page).toHaveTitle(/PlayWithWeb/)
  })

  test('TC03 - Verify hero heading is visible', async () => {
    await expect(homePage.heroHeading).toBeVisible()
  })

  test('TC04 - Verify Shop Now and View Deals links', async () => {
    await expect(homePage.shopNowButton).toBeVisible()
    await expect(homePage.viewDealsButton).toBeVisible()
  })

  test('TC05 - Verify category section is visible', async () => {
    await expect(homePage.categoryHeading).toBeVisible()
  })

  test('TC06 - Verify all product categories are visible', async () => {
    const categories = [
      'Audio',
      'Laptops',
      'Phones',
      'Wearables',
      'Gaming',
      'Accessories',
      'Apparel',
    ]

    for (const category of categories) {
      await expect(homePage.categories.getCategoryLink(category)).toBeVisible()
    }
  })

  test('TC07 - Verify Featured Products section', async () => {
    await expect(homePage.featuredProductsHeading).toBeVisible()
  })

  test('TC08 - Verify newsletter subscription elements', async () => {
    await expect(homePage.newsletterInput).toBeVisible()
    await expect(homePage.subscribeButton).toBeVisible()
  })
})
