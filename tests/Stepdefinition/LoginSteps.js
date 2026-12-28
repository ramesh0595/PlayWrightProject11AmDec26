import { Given, When, Then } from "@cucumber/cucumber";
import baseUtils from "../Utility/BaseClass.js";
import LoginPage from "../Pages/LoginPage.js";
import RegistrationPage from "../Pages/RegistrationPage.js";
import assert from "assert";

let login;
let register;

Given("The user should be in facebook page", async function () {
  console.log("----Browser launch maitained in Hooks------------");
});

When(
  "The user has to fill the username {string} and password {string}",
  async function (user, pass) {
    login = new LoginPage(this.page);
    await login.enterUsername(user);
    await login.enterPassword(pass);
  },
);

When("The user has to click the login button", async function () {
  await login.clickLogin();
});

Then("The user should be navigate to Invalid Page", async function () {
  await baseUtils.waitForPage(this.page, 3000);
  const currentURL = await baseUtils.getPageURL(this.page);
  assert.ok(currentURL.includes("Facebook"), "User Not in Invalid Page");
  console.log("-------User Should be In Invalid Page-----");
});

When("The user has to click the create new account link", async function () {
  register = new RegistrationPage(this.page);
  await register.clickCreateAccount();
});

When(
  "The user has to fill firstName,lastName and other details",
  async function () {
    await register.enterFirstName("Ramesh");
    await register.enterLastName("Kumar");
  },
);

When("The user has to click the submit button", async function () {
  await register.clickSubmit();
});

Then(
  "The user should be get successfully registered message",
  async function () {
    console.log("------User Successfully Registered--------");
  },
);
