import Playwright = require('@playwright/test');
import LoginFixtures = require('../Fixtures/login_fixtures');
import LoginTest = require('../pages/logintest');

const {expect, test} = Playwright;
const {Login} = LoginFixtures;
const Logincases = LoginTest;

test('login @smoke',async({page})=>{
    const newlogin =new Login(page);
    await newlogin.navigate();
    await newlogin.login('standard_user','secret_sauce');
})
test('invalidlogin @smoke',async({page})=>{
    const invalid=new Logincases(page);
    await invalid.navigate();
    await invalid.invalidlogin('standard_user','venky');
})

test('Add to Cart',async({page})=>{

})