// Sample Selenium test
const {Builder,By}=require("selenium-webdriver");
(async()=>{
 let driver=await new Builder().forBrowser("chrome").build();
 await driver.get("http://localhost:3000");
 await driver.findElement(By.id("task")).sendKeys("Interview Prep");
})();