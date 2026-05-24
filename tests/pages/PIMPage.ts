import { Page } from '@playwright/test';

export class PIMPage {
  constructor(private page: Page) {}

  async goToEmployeeList() {
    await this.page.locator('.oxd-main-menu-item:has-text("PIM")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToAddEmployee() {
    await this.goToEmployeeList();
    await this.page.locator('.oxd-topbar-body-nav-tab:has-text("Add Employee")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async fillEmployeeForm(firstName: string, lastName: string, employeeId: string) {
    await this.page.locator('input[name="firstName"]').fill(firstName);
    await this.page.locator('input[name="lastName"]').fill(lastName);

    // OrangeHRM auto-generates an ID, so clear it before entering ours
    const idField = this.page.locator('.oxd-grid-item:has(.oxd-label:has-text("Employee Id")) input.oxd-input');
    await idField.clear();
    await idField.fill(employeeId);
  }

  async clickSave() {
    await this.page.locator('button[type="submit"]:has-text("Save")').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchById(employeeId: string) {
    const idInput = this.page.locator('.oxd-grid-item:has(.oxd-label:has-text("Employee Id")) input');
    await idInput.waitFor({ state: 'visible' });
    await idInput.clear();
    await idInput.fill(employeeId);
    await this.page.locator('button[type="submit"]:has-text("Search")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async getTableRowCount(): Promise<number> {
    return await this.page.locator('.oxd-table-body .oxd-table-row').count();
  }

  getFirstRow() {
    return this.page.locator('.oxd-table-body .oxd-table-row').first();
  }

  async clickEdit(rowIndex: number = 0) {
    await this.page.locator('.oxd-table-body .oxd-table-row').nth(rowIndex).locator('.bi-pencil-fill').click();
    await this.page.waitForLoadState('networkidle');
  }

  async updateName(newFirstName: string, newLastName: string) {
    const firstNameInput = this.page.locator('input[name="firstName"]');
    const lastNameInput = this.page.locator('input[name="lastName"]');

    await firstNameInput.waitFor({ state: 'visible' });
    await firstNameInput.fill(newFirstName);
    await lastNameInput.waitFor({ state: 'visible' });
    await lastNameInput.fill(newLastName);
  }

  async deleteEmployee(rowIndex: number = 0) {
    await this.page.locator('.oxd-table-body .oxd-table-row').nth(rowIndex).locator('.bi-trash').click();
    await this.page.locator('button:has-text("Yes, Delete")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async waitForSuccessToast(): Promise<string> {
    const toast = this.page.locator('.oxd-toast--success');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
    return await toast.innerText();
  }

  async getRecordCountText(): Promise<string> {
    return await this.page.locator('.orangehrm-horizontal-padding span').textContent() || '';
  }
}
