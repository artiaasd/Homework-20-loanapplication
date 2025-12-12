import { test, expect } from '@playwright/test';
import {LoanPage} from "../pages/LoanPage";

let loan: LoanPage;

test.beforeEach(async ({ page }) => {
    loan = new LoanPage(page);
    await loan.open();
});


test('verify page have all elements in place ', async ({ page }) => {
    await expect(loan.amountField).toBeVisible();
    await expect(loan.amountSlider).toBeVisible();
    await expect(loan.periodField).toBeVisible();
    await expect(loan.periodSlider).toBeVisible();
    await expect(loan.applyButton).toBeVisible();
});

test('verify and apply for loan button scrolls back to the top', async ({ page }) => {
    await loan.scrollToImage1()
    await expect(loan.amountField).toBeInViewport()
    await loan.scrollToImage2()
    await expect(loan.amountField).toBeInViewport()
});

test('apply for loan e2e flow', async ({ page }) => {
    await loan.applyForLoan()
    await expect(loan.loginContinueButton).toBeDisabled()
    await loan.login()
    await expect(loan.finalPageNameField).toBeVisible()
    await expect(loan.finalPageLanguageField).toBeVisible()
    await loan.completeFinalForm()
    await expect(loan.amountField).toBeInViewport()
});

test('verify validation error for amount field', async ({ page }) => {
    await loan.fillAmount('0')
    await expect(loan.error).toBeVisible()
    await loan.fillAmount('550')
    await expect(loan.error).toBeHidden()
});
