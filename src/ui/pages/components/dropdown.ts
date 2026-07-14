import { Locator } from '@playwright/test';

export class DropdownComponent {
  private readonly locator: Locator;

  constructor(locator: Locator) {
    this.locator = locator;
  }

  async selectByValue(value: string): Promise<void> {
    await this.locator.selectOption({ value });
  }

  async selectByLabel(label: string): Promise<void> {
    await this.locator.selectOption({ label });
  }

  async getSelectedValue(): Promise<string> {
    return this.locator.inputValue();
  }

  async getSelectedLabel(): Promise<string> {
    const value = await this.locator.inputValue();
    const option = this.locator.locator(`option[value="${value}"]`);
    return (await option.textContent())?.trim() ?? '';
  }

  async getAllOptions(): Promise<string[]> {
    return this.locator.locator('option').allTextContents();
  }
}
