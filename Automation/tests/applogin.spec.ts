import {expect, test} from '@playwright/test';
import { Login } from '../Fixtures/login_fixtures';

test('login @smoke',async({page})=>{
    const newlogin =new Login(page);
    await newlogin.navigate();
    await newlogin.login('standard_user','secret_sauce');
})