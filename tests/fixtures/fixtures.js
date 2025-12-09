import {test as base} from 'playwright-bdd'
import * as Pages from './pages.js';

const {EcomLoginPage, EcomChangeNamePage} = Pages;

const createTestFunction = (PageClass) => async ({page}, use) => {
    await use(new PageClass(page));
}

export const test = base.extend({
    ecomLoginPage: createTestFunction(EcomLoginPage),
    ecomChangeNamePage: createTestFunction(EcomChangeNamePage)
});


export {expect} from '@playwright/test'
