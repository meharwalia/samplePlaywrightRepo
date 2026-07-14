import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { ErrorMessageComponent } from '../components/errorMessage';
import { Route } from '../../enums';
import { CheckoutInfo } from '../../../@types';

export class CheckoutInfoPage extends BasePage {
  readonly errorMessage: ErrorMessageComponent;

  private readonly pageTitle: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.errorMessage = new ErrorMessageComponent(page);
    this.pageTitle = page.locator('.title');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async goto(): Promise<void> {
    await this.navigate(Route.CheckoutInfo);
    await this.waitForVisible(this.firstNameInput);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async fillCheckoutInfo(info: CheckoutInfo): Promise<void> {
    await this.fillInput(this.firstNameInput, info.firstName);
    await this.fillInput(this.lastNameInput, info.lastName);
    await this.fillInput(this.postalCodeInput, info.postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.clickElement(this.continueButton);
  }

  async clickCancel(): Promise<void> {
    await this.clickElement(this.cancelButton);
  }

  async submitInfo(info: CheckoutInfo): Promise<void> {
    await this.fillCheckoutInfo(info);
    await this.clickContinue();
  }

  async submitInfoExpectingError(info: CheckoutInfo): Promise<string> {
    await this.fillCheckoutInfo(info);
    await this.clickContinue();
    await this.errorMessage.waitForMessage();
    return this.errorMessage.getMessage();
  }
}
