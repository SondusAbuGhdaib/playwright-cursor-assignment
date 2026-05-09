import { test } from '@playwright/test';
import { validStudent } from '../data/studentData';
import { PracticeFormPage } from '../pages/PracticeFormPage';

test.describe('Practice Form - Positive Tests', () => {
  test('should submit student registration form successfully', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.fillRequiredFields(validStudent);
    await practiceFormPage.fillOptionalFields(validStudent);
    await practiceFormPage.submit();

    await practiceFormPage.expectConfirmationModal();
    await practiceFormPage.expectStudentData(validStudent);
  });
});