import { Page, Locator } from '@playwright/test'
import { BasePage } from './base.page'
import { CategoryComponent } from './components/category.component'

export class HomePage extends BasePage {
  readonly heroHeading: Locator
  readonly shopNowButton: Locator
  readonly viewDealsButton: Locator

  readonly categoryHeading: Locator
  readonly featuredProductsHeading: Locator

  readonly categories: CategoryComponent

  readonly newsletterInput: Locator
  readonly subscribeButton: Locator

  constructor(page: Page) {
    super(page)

    this.heroHeading = page.getByRole('heading', {
      name: 'Gear up for less',
    })

    this.shopNowButton = page.getByRole('link', {
      name: 'Shop now',
    })

    this.viewDealsButton = page.getByRole('link', {
      name: 'View deals',
    })

    this.categoryHeading = page.getByRole('heading', {
      name: 'Shop by category',
    })

    this.featuredProductsHeading = page.getByRole('heading', {
      name: 'Featured products',
    })

    this.categories = new CategoryComponent(page)

    this.newsletterInput = page.getByPlaceholder('you@example.com')
    this.subscribeButton = page.getByRole('button', {
      name: 'Subscribe',
    })
  }

  async navigateToHomePage() {
    await this.navigate('/')
  }
}
