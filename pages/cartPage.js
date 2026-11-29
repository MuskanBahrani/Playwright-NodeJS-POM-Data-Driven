import {expect} from "@playwright/test"

export default class CartPage{


          constructor(page){
                    this.linkToCart = page.locator("//a[text()='shopping cart']")
                    this.cartPageHeading = page.locator("div#content h1")
                    this.productAdded = page.locator("//a[text()='iMac']").last()
                    this.checkoutButton = page.locator("//a[text()='Checkout']")
          }

          async openCart(){
                    await this.linkToCart.click()
          }

          async verifyCartOpened(){
                    await expect(this.cartPageHeading).toContainText("Shopping Cart")
          }

          async verifyProductAdded(){
                    await expect(this.productAdded).toBeEnabled()
          }

          async checkout(){
                    await this.checkoutButton.click()
          }
}