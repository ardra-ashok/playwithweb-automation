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

  test('TC07 - Verify category links navigate to their categories', async ({ page }) => {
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
      await homePage.navigateToHomePage()
      const categoryLink = homePage.categories.getCategoryLink(category)
      await expect(categoryLink).toBeVisible()

      const href = await categoryLink.getAttribute('href')
      expect(href).toBe(`products.html?category=${category.toLowerCase()}`)

      const navigationResponsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())
        return response.request().resourceType() === 'document'
          && url.pathname.endsWith('/products.html')
          && url.searchParams.get('category') === category.toLowerCase()
      })

      await Promise.all([
        page.waitForURL(new RegExp(`products\\.html\\?category=${category.toLowerCase()}$`)),
        categoryLink.click(),
      ])

      const navigationResponse = await navigationResponsePromise
      expect(navigationResponse.status()).toBeLessThan(400)
      await expect(page.getByRole('heading', { name: category, exact: true })).toBeVisible()
    }
  })

  test('TC08 - Verify Featured Products section', async () => {
    await expect(homePage.featuredProductsHeading).toBeVisible()
  })

  test('TC09 - Verify newsletter subscription elements', async () => {
    await expect(homePage.newsletterInput).toBeVisible()
    await expect(homePage.subscribeButton).toBeVisible()
  })

  test('TC10 - Verify footer is visible', async () => {
    await expect(homePage.footer.footer).toBeVisible()
  })

  test('TC11 - Verify footer links are displayed', async () => {
    await expect(homePage.footer.footerLinks.first()).toBeVisible()
    const linkCount = await homePage.footer.footerLinks.count()
    expect(linkCount).toBeGreaterThan(0)

    for (let index = 0; index < linkCount; index++) {
      await expect(homePage.footer.footerLinks.nth(index)).toBeVisible()
    }
  })

  test.only('TC12 - Verify footer link navigation', async ({ page }) => {
    const linkCount = await homePage.footer.footerLinks.count()

    for (let i = 0; i < linkCount; i++) {
      await homePage.navigateToHomePage()
      const footerLink = homePage.footer.footerLinks.nth(i)
      await expect(footerLink).toBeVisible()
      const href = await footerLink.getAttribute('href')
      expect(href).toBeTruthy()
      const expectedUrl = new URL(href!, page.url()).href
      await Promise.all([page.waitForURL(expectedUrl), footerLink.click()])
      console.log(`Navigated to: ${page.url()}`)

      await expect(page).toHaveURL(expectedUrl)
    }
  })
})
