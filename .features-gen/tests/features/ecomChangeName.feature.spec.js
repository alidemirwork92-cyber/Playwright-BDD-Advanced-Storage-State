// Generated from: tests\features\ecomChangeName.feature
import { test } from "../../../tests/fixtures/fixtures.js";

test.describe('Change First Name and Last name', () => {

  test.only('Verify user can update account information successfully', { tag: ['@only'] }, async ({ Given, When, Then, And, ecomChangeNamePage, ecomLoginPage, page }) => { 
    await Given('I navigate as a logged in user to "https://ecommerce-playground.lambdatest.io/"', null, { page }); 
    await And('I click on My account', null, { ecomLoginPage }); 
    await When('I click on Edit your account information', null, { ecomChangeNamePage }); 
    await And('I change first name to "Pranav"', null, { ecomChangeNamePage }); 
    await And('I change last name to "TestRover"', null, { ecomChangeNamePage }); 
    await And('I click on Continue button', null, { ecomChangeNamePage }); 
    await Then('I should see the success message "Success: Your account has been successfully updated."', null, { ecomChangeNamePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\ecomChangeName.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":["@only"],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I navigate as a logged in user to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":34,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":35,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And I click on My account","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When I click on Edit your account information","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And I change first name to \"Pranav\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Pranav\"","children":[{"start":24,"value":"Pranav","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"And I change last name to \"TestRover\"","stepMatchArguments":[{"group":{"start":22,"value":"\"TestRover\"","children":[{"start":23,"value":"TestRover","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And I click on Continue button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should see the success message \"Success: Your account has been successfully updated.\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Success: Your account has been successfully updated.\"","children":[{"start":34,"value":"Success: Your account has been successfully updated.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end