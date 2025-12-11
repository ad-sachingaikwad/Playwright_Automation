// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { permission } from 'process';
import { use } from 'react';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  retries:1, //failed tc will be retried once
  workers:2, //parallel execution will happen in 2 workers
  //below is implicit wait
  //timeout:40 * 10000,
  expect:{
    //below is wait applied for assertions
    //timeout:50000,
  },
 
  reporter:'html',
  projects:[
      {
      name : 'Chromium',
      use: {
    browserName:"chromium",
    video:'only-on-failure',
    headless:false,
    screenshot:'on',
    trace:'retain-on-failure',
  }},
  {
    name : 'Firefox',
    use: {
  browserName:"firefox",
  permissions:['geolocation'],
  headless:false,
  screenshot:'on',
  trace:'retain-on-failure',
  viewport:{width:720,height:720},
}},
  {
    name : 'Webkit',
    use: {
  browserName:"webkit",
  headless:false,
  //accept SSL certificate
  ignoreHTTPSErrors:true,
  screenshot:'on',
  trace:'retain-on-failure',
  //...devices['iPhone 12'],
}   
  },
  ]
 
});
module.exports=config

//test file will trigger parallel
//individual test will not run in parallel
//to run individual test in parallel we have to create multiple projects
//each project will have its own browser context
//each project can have its own settings
//to run specific project use npx playwright test --project=Firefox
//to run specific test in specific project use npx playwright test tests/ClientAppPO.spec.js --project=Firefox
//Below line make sure the config is availabe for entire project 
//module.exports=config

