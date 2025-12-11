// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  //below is implicit wait
  //timeout:40 * 10000,
  expect:{
    //below is wait applied for assertions
    //timeout:50000,
  },
 
  reporter:'html',
  use: {
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    //If we keep trace:'on' then it will create trace for all the testcases passed/failed
    //If you want to create trace for only failed testcases then use below code
    trace:'retain-on-failure',
  },
});
//Below line make sure the config is availabe for entire project 
module.exports=config

