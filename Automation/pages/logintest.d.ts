import { Page, Locator } from "@playwright/test";
import { Login } from "../Fixtures/login_fixtures";
export declare class Logincases extends Login {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly LoginButton: Locator;
    constructor(page: Page);
    invalidlogin(username: string, password: string): Promise<void>;
}
//# sourceMappingURL=logintest.d.ts.map