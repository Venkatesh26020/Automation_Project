import { Locator, type Page } from '@playwright/test';
export declare class Login {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly LoginButton: Locator;
    constructor(page: Page);
    navigate(): Promise<void>;
    login(username: string, password: string): Promise<void>;
}
export declare const test: import("@playwright/test").TestType<import("@playwright/test").PlaywrightTestArgs & import("@playwright/test").PlaywrightTestOptions & {
    LoginPage: Page;
}, import("@playwright/test").PlaywrightWorkerArgs & import("@playwright/test").PlaywrightWorkerOptions>;
//# sourceMappingURL=login_fixtures.d.ts.map