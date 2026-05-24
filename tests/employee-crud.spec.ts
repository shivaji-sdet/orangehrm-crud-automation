import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { PIMPage } from './pages/PIMPage';

const timestamp = Date.now().toString().slice(-5);

const employee = {
  firstName: 'John',
  lastName: 'Smith',
  employeeId: `E${timestamp}`,
};

const updatedData = {
  firstName: 'Johnny',
  lastName: 'Smithson',
};

test.describe.serial('Employee CRUD', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('Admin', 'admin123');
  });

  test('Create - add new employee', async ({ page }) => {
    const pim = new PIMPage(page);

    await pim.goToAddEmployee();
    await pim.fillEmployeeForm(employee.firstName, employee.lastName, employee.employeeId);
    await pim.clickSave();

    await page.waitForTimeout(3000);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('h6:has-text("Personal Details")')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('.orangehrm-edit-employee-name')).toContainText(employee.firstName);
  });

  test('Read - search and verify employee in list', async ({ page }) => {
    const pim = new PIMPage(page);

    await pim.goToEmployeeList();
    await page.waitForTimeout(2000);

    await pim.searchById(employee.employeeId);
    await page.waitForTimeout(2000);

    expect(await pim.getTableRowCount()).toBe(1);

    const row = pim.getFirstRow();
    await expect(row).toContainText(employee.firstName);
    await expect(row).toContainText(employee.lastName);
  });

  test('Update - edit employee name and verify', async ({ page }) => {
    const pim = new PIMPage(page);

    await pim.goToEmployeeList();
    await page.waitForTimeout(2000);
    await pim.searchById(employee.employeeId);
    await page.waitForTimeout(2000);

    await pim.clickEdit(0);
    await page.waitForTimeout(3000);

    await pim.updateName(updatedData.firstName, updatedData.lastName);
    await pim.clickSave();

    const toast = await pim.waitForSuccessToast();
    expect(toast).toContain('Successfully Updated');

    // reload so the sidebar name header picks up the new value
    await page.reload();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.orangehrm-edit-employee-name')).toContainText(updatedData.firstName);
  });

  test('Delete - remove employee and confirm deletion', async ({ page }) => {
    const pim = new PIMPage(page);

    await pim.goToEmployeeList();
    await page.waitForTimeout(2000);
    await pim.searchById(employee.employeeId);
    await page.waitForTimeout(2000);

    expect(await pim.getTableRowCount()).toBe(1);

    await pim.deleteEmployee(0);

    const toast = await pim.waitForSuccessToast();
    expect(toast).toContain('Successfully Deleted');

    await page.waitForTimeout(2000);
    await pim.searchById(employee.employeeId);
    await page.waitForTimeout(2000);

    const recordText = await pim.getRecordCountText();
    expect(recordText).toContain('No Records Found');
  });

});
