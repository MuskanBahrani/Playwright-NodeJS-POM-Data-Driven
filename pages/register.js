import {expect} from "@playwright/test"
export default class Register{


          constructor(page){
                    this.page = page;
                    this.firstNameInput = page.locator("#input-firstname");
                    this.lastNameInput = page.locator("#input-lastname");
                    this.emailInput = page.locator("#input-email");
                    this.telephoneInput  = page.locator("#input-telephone");
                    this.passwordInput = page.locator("#input-password")
                    this.confirmPasswordInput = page.locator("#input-confirm")
                    this.rejectNewsLetter = page.locator("//input[@value='0']")
                    this.privacyPolicy = page.locator("//input[@name='agree']")
                    this.continueButton = page.locator("//input[@value='Continue']")
                    this.confirmationMessage = page.locator("div#content h1")

          }
          

          async enterDetails(firstName , lastName , email, telephone , password){
                    await this.firstNameInput.fill(firstName)
                    await this.lastNameInput.fill(lastName);
                    await this.emailInput.fill(email)
                    await this.telephoneInput.fill(telephone)
                    await this.passwordInput.fill(password)
                    await this.confirmPasswordInput.fill(password)
                    await this.rejectNewsLetter.click()
                    await this.privacyPolicy.click()
                    await this.continueButton.click()
                   
          }


          async verifyRegistration(){
                    await expect(this.confirmationMessage).toContainText("Your Account Has Been Created!");
          }


}
