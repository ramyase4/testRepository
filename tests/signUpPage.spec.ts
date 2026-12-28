import { Locator, Page } from "@playwright/test";

export class signupPage {

    // Define the variables
    private readonly page : Page;
    private readonly signupLink : Locator;
    private readonly usernameInput : Locator;
    private readonly passwordInput :Locator;
    private readonly signUpButton: Locator;

    constructor(page : Page) {
        this.page = page;
        this.signupLink = this.page.locator('#signin2');
        this.usernameInput = this.page.locator('#sign-username');
        this.passwordInput = this.page.locator('#sign-password');
        this.signUpButton = this.page.getByRole('button' , {name : 'Sign up'});

    }

  //Create reusable actions
  async navigateToSignup() {
    await this.signupLink.click();
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async signUpButtonClick(){
    await this.signUpButton.click();
  }

  /*async signup(username:string, password:string): Promise<string> {
    await this.navigateToSignup();
    await this.fillUsername(username);
    await this.fillPassword(password);

    const dialogPromise = this.page.waitForEvent('dialog');
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }*/
}