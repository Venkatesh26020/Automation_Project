"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const login_fixtures_1 = require("../Fixtures/login_fixtures");
const logintest_1 = require("../pages/logintest");
(0, test_1.test)('login @smoke', async ({ page }) => {
    const newlogin = new login_fixtures_1.Login(page);
    await newlogin.navigate();
    await newlogin.login('standard_user', 'secret_sauce');
});
(0, test_1.test)('invalidlogin @smoke', async ({ page }) => {
    const invalid = new logintest_1.Logincases(page);
    await invalid.navigate();
    await invalid.invalidlogin('standard_user', 'venky');
});
(0, test_1.test)('Add to Cart', async ({ page }) => {
});
//# sourceMappingURL=applogin.spec.js.map