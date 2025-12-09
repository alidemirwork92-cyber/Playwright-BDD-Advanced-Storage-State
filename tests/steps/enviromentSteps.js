import {createBdd} from 'playwright-bdd';
import {test} from '../fixtures/fixtures'
import {expect} from '@playwright/test'
const { Given, When, Then } = createBdd(test);

Given('I navigate to home page', async ({ecomLoginPage}) => {
  // Step: Given I navigate to home page
  // From: tests\features\environment.feature:10:3
  await ecomLoginPage.navigateToUrl(process.env.URL)
  console.log(process.env.URL)
});

Given('I enter E-Mail Address and Password', async ({ecomLoginPage}) => {
  // Step: And I enter E-Mail Address and Password
  // From: tests\features\environment.feature:12:3
  await ecomLoginPage.enterEmailAddress(process.env.EMAIL)
  await ecomLoginPage.enterPassword(process.env.PASSWORD)
  console.log('Email:', process.env.EMAIL);
  console.log('Password', process.env.PASSWORD);
});