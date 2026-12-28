"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logincases = void 0;
const test_1 = require("@playwright/test");
const login_fixtures_1 = require("../Fixtures/login_fixtures");
class Logincases extends login_fixtures_1.Login {
    page;
    username;
    password;
    LoginButton;
    constructor(page) {
        super(page);
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.LoginButton = page.getByRole('button', { name: 'Login' });
    }
    async invalidlogin(username, password) {
        await this.page.screenshot({ path: 'invalid.png', fullPage: true });
        await this.username.fill(username);
        await this.password.fill(password);
        this.LoginButton.click();
        // await expect(this.page.getByRole('alert',{name:'Username and password do not match any user in this service'}));
        await this.page.screenshot({ path: 'afterinvalid.png', fullPage: true });
    }
}
exports.Logincases = Logincases;
//# sourceMappingURL=logintest.js.map