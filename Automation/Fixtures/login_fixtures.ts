import {test as base,expect,Locator,type Page} from '@playwright/test'

export class Login{
    readonly page:Page
    readonly username:Locator;
    readonly password:Locator;
    readonly LoginButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.username=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.LoginButton=page.getByRole('button',{name:'Login'});
    }
    async navigate(){
        await this.page.goto('https://www.saucedemo.com/')
    }
    async login(username:string,password:string){
        await this.username.getByPlaceholder('Username').fill(username);
        await this.password.getByPlaceholder('Password').fill(password);
        await this.LoginButton.getByRole('button',{name:'Login'}).click();
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }
}
export const test=base.extend<{LoginPage:Page}>({
    LoginPage: async ({page},use) =>
    await use(page) })

