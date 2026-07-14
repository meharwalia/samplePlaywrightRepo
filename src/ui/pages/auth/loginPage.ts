import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { ErrorMessageComponent } from '../components/errorMessage';
import { Route } from '../../enums';
import { UserCredentials } from '../../../@types';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly errorMessage: ErrorMessageComponent;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = new ErrorMessageComponent(page);
  }

  async goto(): Promise<void> {
    await this.navigate(Route.Login);
    await this.waitForVisible(this.loginButton);
  }

  async enterUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  async login(credentials: UserCredentials): Promise<void> {
    await this.enterUsername(credentials.username);
    await this.enterPassword(credentials.password);
    await this.clickLogin();
  }

  async loginExpectingError(credentials: UserCredentials): Promise<string> {
    await this.login(credentials);
    await this.errorMessage.waitForMessage();
    return this.errorMessage.getMessage();
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return this.isVisible(this.loginButton);
  }
}
