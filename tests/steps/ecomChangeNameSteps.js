import {createBdd} from 'playwright-bdd';
import {test} from '../fixtures/fixtures'
import {expect} from '@playwright/test'
import userState from '../../playwright/.auth/user2.json' assert { type: 'json' };

const { Given, When, Then } = createBdd(test);

Given('I navigate as a logged in user to {string}', async ({ page }, url) => {
  await page.context().addCookies(userState.cookies);
  await page.goto(url);
});

When('I click on Edit your account information', async ({ecomChangeNamePage}) => {
  // Step: When I click on Edit your account information
  // From: tests\features\changeName.feature:13:5
  await ecomChangeNamePage.clickOnEditMyAccount()
});

When('I change first name to {string}', async ({ecomChangeNamePage}, firstName) => {
  // Step: And I change first name to "SRK"
  // From: tests\features\changeName.feature:14:5
  await ecomChangeNamePage.editFirstName(firstName)
});

When('I change last name to {string}', async ({ecomChangeNamePage}, lastName) => {
  // Step: And I change last name to "Jawaan"
  // From: tests\features\changeName.feature:15:5
  await ecomChangeNamePage.editLastName(lastName)
});

When('I click on Continue button', async ({ecomChangeNamePage}) => {
  // Step: And I click on Continue button
  // From: tests\features\changeName.feature:16:5
  await ecomChangeNamePage.clickOnContinue()
});

Then('I should see the success message {string}', async ({ecomChangeNamePage}, message) => {
  // Step: Then I should see the success message "Success: Your account has been successfully updated."
  // From: tests\features\changeName.feature:17:5
  await expect(ecomChangeNamePage.success_Message).toContainText(new RegExp(message));
});

