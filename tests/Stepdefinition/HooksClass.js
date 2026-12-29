import { Before, After, Status } from "@cucumber/cucumber";
import baseUtils from "../Utility/BaseClass.js";

//Normal Hooks
Before(async function () {
  console.log("---------Before Scenario--------");
  this.browser = await baseUtils.launchBrowser("chromium", false);
  this.context = await baseUtils.launchContext(this.browser);
  this.page = await baseUtils.launchPage(this.context);
  await baseUtils.launchUrl(this.page, "https://www.facebook.com/");
});

After(async function (Scenario) {
  console.log("---------After Scenario--------");
    await this.page.screenshot({path:"ScreenShots/image.png"})
    await this.page.screenshot({
      path: `ScreenShots/${Date.now()}.png`,
      fullPage: true,
    });

 // TakeScreenshot all Passed and failed scenarios
    const scenarioName = Scenario.pickle.name
      .trim()
      .replace(/[^a-zA-Z0-9]/g, "_");
    const screenshot = await this.page.screenshot({
      path: `ScreenShots/${scenarioName}.png`,
      fullPage: true,
    });
  //   await this.attach(screenshot, "image/png");

  //Takescreenshot only Failed Scenarios
  if (Scenario.result.status === Status.FAILED) {
    const scenarioName = Scenario.pickle.name
      .trim()
      .replace(/[^a-zA-Z0-9]/g, "_");
    const screenshot = await this.page.screenshot({
      path: `ScreenShots/${scenarioName}.png`,
      fullPage: true,
    });
    await this.attach(screenshot, "image/png");
  }
  await baseUtils.pageClose(this.page);
});
