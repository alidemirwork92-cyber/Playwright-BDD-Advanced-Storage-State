import {createBdd} from 'playwright-bdd';
import {test} from '../fixtures/fixtures'
import {expect} from '@playwright/test'

const { Given, When, Then } = createBdd(test);

Given('I navigate to {string}', async ({ecomLoginPage}, url) => {
  await ecomLoginPage.navigateToUrl(url);
});

Given('I click on My account', async ({ecomLoginPage}) => {
  await ecomLoginPage.clickOnMyAccount();
});

Given('I enter E-Mail Address {string}', async ({ecomLoginPage}, emailAddress) => {
  await ecomLoginPage.enterEmailAddress(emailAddress)
});

Given('I enter password {string}', async ({ecomLoginPage}, password) => {
  await ecomLoginPage.enterPassword(password)
});

When('I click on submit button', async ({ecomLoginPage}) => {
  await ecomLoginPage.clickOnLoginBtn()
});

Then('I should verify url contains {string}', async ({ecomLoginPage}, logged_url) => {
  await ecomLoginPage.verifyUserLandOnAccountPageLoggedIn(logged_url)
});

Then('I should verify user is not able to login and url contains {string}', async ({ecomLoginPage}, login_url) => {
  await ecomLoginPage.verifyUserIsNotAbleToLogin(login_url)
});


