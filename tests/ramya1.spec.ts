import {test, expect} from '@playwright/test'

//const dataset  = require("../test
//const dataset = require("../testdata.json")

class loginPage {
    constructor(page:any){


        
        this.page = page;
        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page. Locator('.oxd-button');
        this.dashboard = page.locator('.oxd-topbar-header');
    }

    async login(userName , password) {
       // await this.userName.fill('Admin');
       // await this.password.fill('admin123');

       await this.userName.fill(userName);
       await this.password.fill(password);
       await this.loginButton.click();
    }
}

module.exports = {loginPage};
