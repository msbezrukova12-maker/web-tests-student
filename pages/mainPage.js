import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginButton = page.locator('[data-marker="login-button-desktop"]');
    this.profileLink = page.getByText('Профиль', { exact: true });
  }

  async openLogin() {
    await this.loginButton.click();
  }

  async openProfile() {
    const user = await this.page.evaluate(() =>
      JSON.parse(localStorage.getItem('auth_user'))
    );
    const userMenu = this.page.locator('header').getByText(user.first_name);
    await userMenu.click();
    await this.profileLink.click();
  }
}
