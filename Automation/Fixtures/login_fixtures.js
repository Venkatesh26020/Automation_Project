"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.test = exports.Login = void 0;
const test_1 = require("@playwright/test");
class Login {
    page;
    username;
    password;
    LoginButton;
    constructor(page) {
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.LoginButton = page.getByRole('button', { name: 'Login' });
    }
    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }
    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.LoginButton.click();
        await (0, test_1.expect)(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await this.page.screenshot({ path: 'screenshot.png', fullPage: true });
    }
}
exports.Login = Login;
exports.test = test_1.test.extend({
    LoginPage: async ({ page }, use) => await use(page)
});
//# sourceMappingURL=login_fixtures.js.map