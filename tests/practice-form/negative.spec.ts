import { test } from '@playwright/test';
import { validStudent, invalidStudentData } from '../data/studentData';
import { PracticeFormPage } from '../pages/PracticeFormPage';

test.describe('Practice Form - Negative Tests', () => {
  test('should not submit form when required fields are empty', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.submit();

    await practiceFormPage.expectNoConfirmationModal();
  });

  test('should not submit form with invalid email format', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.fillRequiredFields({
      ...validStudent,
      email: invalidStudentData.invalidEmail,
    });
    await practiceFormPage.submit();

    await practiceFormPage.expectNoConfirmationModal();
  });

  test('should not submit form with invalid mobile number', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.fillRequiredFields({
      ...validStudent,
      mobile: invalidStudentData.invalidMobile,
    });
    await practiceFormPage.submit();

    await practiceFormPage.expectNoConfirmationModal();
  });
});