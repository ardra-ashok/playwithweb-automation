import { Page } from '@playwright/test'

export class BasePage {
  constructor(protected page: Page) {}

  async navigate(path: string = '/') {
    await this.page.goto(path)
  }

  async getPageTitle() {
    return await this.page.title()
  }

  async refreshPage() {
    await this.page.reload()
  }
}
