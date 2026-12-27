import { Page, Locator } from '@playwright/test'

export class CategoryComponent {
  readonly categorySection: Locator

  constructor(private page: Page) {
    this.categorySection = page.getByRole('region', {
      name: 'Shop by category',
    })
  }

  getCategoryLink(categoryName: string): Locator {
    return this.categorySection.getByRole('link', {
      name: categoryName,
      exact: true,
    })
  }
}
