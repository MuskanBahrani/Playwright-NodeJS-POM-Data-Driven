import {test as base , expect} from "@playwright/test"


//using test as base to create a custom fixture thag can be used in classes where we import this

const test = base.extend({ //base extend -> create custom fixture
          page: async({page} ,  use)=>{
                    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

                    await use(page)
                    //passes page to test where this fixture is used
          }
});

export {test,expect};

