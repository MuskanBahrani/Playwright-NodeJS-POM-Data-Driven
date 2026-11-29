import {expect} from "@playwright/test"

export default class ProductPage{

          constructor(page){
                    this.page = page
                    this.product = page.locator("div.product-thumb").first()
                    this.productName = this.product.locator("div.caption h4 a")
                    this.addTocartButton = this.product.locator("span.hidden-xs")
                    this.successMessage = page.locator("//div[@class='alert alert-success alert-dismissible']")
          }

          async addProductToCart(){
                    const printProductName = await this.productName.textContent()
                    console.log(`Product name is ${printProductName}`)
                    await this.addTocartButton.click();
          }

          async verifyProductAddedSuccesfully(){
                    expect(this.successMessage).toContainText("Success")
          }
}