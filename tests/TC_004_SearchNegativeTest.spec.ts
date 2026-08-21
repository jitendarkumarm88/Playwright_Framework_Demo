import '../utils/hooks';
import {expect, test} from '@playwright/test';  
import {HomePage} from '../pages/HomePage'
import { SearchPage } from '../pages/SearchPage';
import { TestConfig } from '../testconfig';

test('TC_004_SearchProduct_Negative @sanity', async ({ page }) => {

    await page.goto(TestConfig.appUrl);
     
    //const homePage = new HomePage(page);

    //  Search product from header
    const searchPage = new SearchPage(page);
    await searchPage.searchProduct(TestConfig.invalidsearchProduct);

  

    // Validation
   const errormessage = await searchPage.getNoResultsMessage();
     expect(errormessage).toContain('There is no product that matches the search criteria.'); 

});