import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.content = page.locator('main');
  }

  email(value) {
    return this.content.getByText(value, { exact: true })
      .or(this.content.locator('input[value=' + JSON.stringify(value) + ']'));
  }
}
