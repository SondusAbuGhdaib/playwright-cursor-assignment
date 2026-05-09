import { test } from '@playwright/test';
import { PracticeFormPage } from '../pages/PracticeFormPage';

test.describe('Practice Form - Field Validation Tests', () => {
  test('should display Practice Form page correctly', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();

    await practiceFormPage.expectPageFieldsVisible();
  });

  test('should allow selecting gender', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.selectFemaleGender();

    await practiceFormPage.expectFemaleGenderSelected();
  });

  test('should allow selecting hobby', async ({ page }) => {
    const practiceFormPage = new PracticeFormPage(page);

    await practiceFormPage.open();
    await practiceFormPage.selectReadingHobby();

    await practiceFormPage.expectReadingHobbySelected();
  });
});