import type { Page, Locator } from "@playwright/test";
import fixtures = require("../Fixtures/login_fixtures");

class Logincases extends fixtures.Login {
    readonly page:Page;
    readonly username:Locator;
    readonly password:Locator;
    readonly LoginButton:Locator;

    constructor(page:Page){
        super(page)
        this.page=page;
        this.username=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.LoginButton=page.getByRole('button',{name:'Login'});
    }
    async invalidlogin(username:string,password:string){
        await this.page.screenshot({path:'invalid.png',fullPage:true})
        await this.username.fill(username);
        await this.password.fill(password);
        this.LoginButton.click();
        // await expect(this.page.getByRole('alert',{name:'Username and password do not match any user in this service'}));
        await this.page.screenshot({path:'afterinvalid.png',fullPage:true})
    }

}

export = Logincases;