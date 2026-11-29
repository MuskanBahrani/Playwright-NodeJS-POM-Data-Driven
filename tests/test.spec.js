import {test} from "../utils/BaseTest.js"

import register from "../pages/register.js"
import Search from "../pages/search.js"
import ProductPage from "../pages/productPage.js"
import CartPage from "../pages/cartPage.js"

import fs from "fs";
import { parse } from "csv-parse/sync";

const csv = fs.readFileSync(new URL("../Data/registrationData.csv" , import.meta.url),"utf-8")
const registrationData = parse(csv,{columns:true,akip_empty_lines:true,trim:true})


test.describe.serial('Registration and Login Flow', () => {

          for(const data of registrationData){

test(`E2E Register->Search->Cart for ${data.firstName}` , async({page})=>{

          

          
          console.log("REGISTRATION TEST STARTED");
          const registerObject = new register(page);
          await registerObject.enterDetails(data.firstName , data.lastName , data.email , data.phone , data.password);
          await registerObject.verifyRegistration()
          console.log("User registered")

          console.log("Searching product started")
          const searchObject = new Search(page)
          const productName = "mac"
          await searchObject.searchProduct(productName)
          await searchObject.headingDisplayed(productName)
          console.log("product found")

          console.log("Product page loaded")
          const productPageObject = new ProductPage(page);
          await productPageObject.addProductToCart()
          await productPageObject.verifyProductAddedSuccesfully()
          console.log("product added to cart")

          console.log("Opening cart and checking out")
          const c1 = new CartPage(page)
          await c1.openCart()
          await c1.verifyCartOpened()
          await c1.verifyProductAdded()
          await c1.checkout()
          console.log("check out done successfully")
          

})
}
})