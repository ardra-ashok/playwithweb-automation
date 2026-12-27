import { Page, Locator } from '@playwright/test'

export class FooterComponent {
  readonly page: Page
  readonly footer: Locator
  readonly footerLinks: Locator

  constructor(page: Page) {
    this.page = page
    this.footer = page.locator('footer')
    this.footerLinks = this.footer.getByRole('link')
  }

  async getFooterLinks() {
    return this.footerLinks.allTextContents()
  }

  async clickFooterLink(name: string) {
    await this.footer.getByRole('link', { name }).click()
  }
}
