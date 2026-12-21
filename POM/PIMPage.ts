import { Page, Locator } from "@playwright/test";
export class PIMPage {
  readonly page: Page;
  readonly PIMLink: Locator;
  readonly addEmployeeButtonMenu: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;
  readonly createLoginDeatilsCheckbox: Locator;
  readonly employeeFirstNameNameRequiredFieldErrorMessage: Locator;
  readonly employeeLastNameNameRequiredFieldErrorMessage: Locator;
  readonly createUserNameNameRequiredFieldErrorMessage: Locator;
  readonly createUserNamePasswordNameRequiredFieldErrorMessage: Locator;
  readonly createUserNameConfirmedPasswordNameRequiredFieldErrorMessage: Locator;
  readonly userNameTextBox: Locator;
  readonly passwordTextBox: Locator;
  readonly confirmPasswordTextBox: Locator;
  readonly fileUpload: Locator;

  constructor(page: Page) {
    this.page = page;
    this.PIMLink = this.page.getByRole("link", { name: "PIM" });
    this.addEmployeeButtonMenu = this.page.getByRole("link", {name: "Add Employee",});
    this.firstNameInput = this.page.getByRole("textbox", {name: "First Name",});
    this.middleNameInput = this.page.getByRole("textbox", {name: "Middle Name",});
    this.lastNameInput = this.page.getByRole("textbox", { name: "Last Name" });
    this.saveButton = this.page.getByRole("button", { name: "Save" });
    this.createLoginDeatilsCheckbox = this.page.locator(".oxd-switch-input");
    this.employeeFirstNameNameRequiredFieldErrorMessage = this.page.locator("//input[@name='firstName']/following::span[1]");
    this.employeeLastNameNameRequiredFieldErrorMessage = this.page.locator("//input[@name='lastName']/following::span[1]");
    this.createUserNameNameRequiredFieldErrorMessage = this.page.locator("//label[text()='Username']/ancestor::div[contains(@class,'oxd-input-group')]/span");
    this.createUserNamePasswordNameRequiredFieldErrorMessage = this.page.locator("//label[text()='Password']/ancestor::div[contains(@class,'oxd-input-group')]/span");
    this.createUserNameConfirmedPasswordNameRequiredFieldErrorMessage = this.page.locator("//label[text()='Confirm Password']/ancestor::div[contains(@class,'oxd-input-group')]/span");
    this.userNameTextBox=this.page.locator("//label[text()='Username']/following::input[1]");
    this.passwordTextBox=this.page.locator("//label[text()='Password']/following::input[1]");
    this.confirmPasswordTextBox=this.page.locator("//label[text()='Confirm Password']/following::input[1]");
    this.fileUpload = this.page.locator('input[type="file"]');
  }

  async addEmployee(firstName: string, middleName: string, lastName: string, userName: string, password: string, confirmPassword: string) {
    await this.PIMLink.waitFor({ state: "visible" });
    await this.PIMLink.click();
    await this.addEmployeeButtonMenu.waitFor({ state: "visible" });
    await this.addEmployeeButtonMenu.click();
    await this.firstNameInput.waitFor({ state: "visible" });
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.waitFor({ state: "visible" });
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.waitFor({ state: "visible" });
    await this.lastNameInput.fill(lastName);
    await this.createLoginDeatilsCheckbox.click();
    await this.userNameTextBox.waitFor({ state: "visible" });
    await this.userNameTextBox.fill(userName);
    await this.passwordTextBox.waitFor({ state: "visible" });
    await this.passwordTextBox.fill(password);
    await this.confirmPasswordTextBox.waitFor({ state: "visible" });
    await this.confirmPasswordTextBox.fill(confirmPassword);
    //file upload code
    const filePath = 'D:\\typescript error.jpg';
    const fileInput = this.page.locator('input[type="file"]');
    await fileInput.setInputFiles(filePath);
    await this.fileUpload.setInputFiles(filePath);



    await this.saveButton.click();

  }
  async VerifyAddEmployeeRequiredDetailsCheck() {
   // await this.PIMLink.click();
    await this.addEmployeeButtonMenu.waitFor({ state: "visible" });
    await this.addEmployeeButtonMenu.click();
    await this.createLoginDeatilsCheckbox.waitFor({ state: "visible" });
    await this.createLoginDeatilsCheckbox.click();
    await this.saveButton.click();
    await this.employeeFirstNameNameRequiredFieldErrorMessage.waitFor({ state: "visible" });
    await this.employeeLastNameNameRequiredFieldErrorMessage.waitFor({ state: "visible" });
    await this.createUserNameNameRequiredFieldErrorMessage.waitFor({ state: "visible" });
    await this.createUserNamePasswordNameRequiredFieldErrorMessage.waitFor({ state: "visible" });
    await this.createUserNameConfirmedPasswordNameRequiredFieldErrorMessage.waitFor({ state: "visible" });

    //get the text of the error message and log it to the console
    const errorMessageText = await this.employeeFirstNameNameRequiredFieldErrorMessage.textContent();
    console.log("Error message text for first name: " + errorMessageText);
    const errorMessageText1 = await this.employeeLastNameNameRequiredFieldErrorMessage.textContent();
    console.log("Error message text for last name: " + errorMessageText1);
    const errorMessageText2 = await this.createUserNameNameRequiredFieldErrorMessage.textContent();
    console.log("Error message text for user name: " + errorMessageText2);
    const errorMessageText3 = await this.createUserNamePasswordNameRequiredFieldErrorMessage.textContent();
    console.log("Error message text for password: " + errorMessageText3);
    const errorMessageText4 = await this.createUserNameConfirmedPasswordNameRequiredFieldErrorMessage.textContent();
    console.log("Error message text for confirmed password: " + errorMessageText4);
    //await this.page.waitForTimeout(7000);
  }
}
