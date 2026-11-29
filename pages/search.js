import {expect} from "@playwright/test"

export default class Search{


          constructor(page){
                    this.page = page;
                    this.searchInput = page.getByPlaceholder("Search")
                    this.searchButton = page.locator("button.btn-default")
                    this.productPageHeading = page.locator("div#content h1")
          }

          async searchProduct(productName){
                    await this.searchInput.fill(productName)
                    await this.searchButton.click()
          }

          async headingDisplayed(productName){
                    await expect(this.productPageHeading).toContainText(productName) 
          }


}