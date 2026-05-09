import { expect, Page } from '@playwright/test';

export class PracticeFormPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://demoqa.com/automation-practice-form');
  }

  async fillRequiredFields(student: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
  }) {
    await this.page.locator('#firstName').fill(student.firstName);
    await this.page.locator('#lastName').fill(student.lastName);
    await this.page.locator('#userEmail').fill(student.email);

    await this.page.locator('label[for="gender-radio-2"]').click({ force: true });

    await this.page.locator('#userNumber').fill(student.mobile);
  }

  async fillOptionalFields(student: {
    subject: string;
    address: string;
  }) {
    await this.page.locator('#subjectsInput').fill(student.subject);

    await this.page.getByText(student.subject, { exact: true }).click();

    await this.page.locator('label[for="hobbies-checkbox-2"]').click({ force: true });

    await this.page.locator('#currentAddress').fill(student.address);
  }

  async submit() {
    await this.page.locator('#submit').click();
  }

  async expectConfirmationModal() {
    await expect(
      this.page.locator('#example-modal-sizes-title-lg')
    ).toHaveText('Thanks for submitting the form');
  }

  async expectNoConfirmationModal() {
    await expect(
      this.page.locator('#example-modal-sizes-title-lg')
    ).not.toBeVisible();
  }

  async expectStudentData(student: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
  }) {
    await expect(
      this.page.getByText(`${student.firstName} ${student.lastName}`)
    ).toBeVisible();

    await expect(
      this.page.getByText(student.email)
    ).toBeVisible();

    await expect(
      this.page.getByText(student.mobile)
    ).toBeVisible();
  }

  async expectPageFieldsVisible() {
    await expect(
      this.page.getByRole('heading', { name: 'Practice Form' })
    ).toBeVisible();

    await expect(this.page.locator('#firstName')).toBeVisible();
    await expect(this.page.locator('#lastName')).toBeVisible();
    await expect(this.page.locator('#userEmail')).toBeVisible();
    await expect(this.page.locator('#userNumber')).toBeVisible();
  }

  async selectFemaleGender() {
    await this.page
      .locator('label[for="gender-radio-2"]')
      .click({ force: true });
  }

  async expectFemaleGenderSelected() {
    await expect(
      this.page.locator('#gender-radio-2')
    ).toBeChecked();
  }

  async selectReadingHobby() {
    await this.page
      .locator('label[for="hobbies-checkbox-2"]')
      .click({ force: true });
  }

  async expectReadingHobbySelected() {
    await expect(
      this.page.locator('#hobbies-checkbox-2')
    ).toBeChecked();
  }
}