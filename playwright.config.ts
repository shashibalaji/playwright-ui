import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options'

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
 //import dotenv from 'dotenv';
// import path from 'path';
 //dotenv.config({ path: path.resolve(__dirname, '.env') });

 require('dotenv').config()
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<TestOptions>({
  //timeout: 30000,
  //globalTimeout: 1000,
  // expect:{
  //   timeout: 4000
  // },
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    globalsQaURL: 'https://www.globalsqa.com/demo-site/draganddrop/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    // actionTimeout: 3000,
    // navigationTimeout:3000,
    // extraHTTPHeaders:{
    //   'Authorization':`Token ${process.env.ACCESS_TOKEN}`
    // }
  },

  //globalSetup: require.resolve('./global-setup.ts'),
  //globalTeardown: require.resolve('./global-teardown.ts'),

  /* Configure projects for major browsers */
  projects: [
    // { name: 'dev',
    //   use:{
    //     ...devices['Desktop Chrome'],
    //     baseURL:'http://localhost:4201/'
    //   }
    // },
    { name: 'setup', testMatch:'api-test/auth.setup.ts'},
    {
      name: 'articleSetup',
      testMatch: 'newArticle.setup.ts',
      dependencies: ['setup'],
      teardown: 'articleCleanUp'
    },
    {
      name: 'articleCleanUp',
      testMatch: 'articleCleanUp.setup.ts'
    },
    {
      name: 'chromium1',
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json' },
      dependencies:['setup']
    },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome']},
      //dependencies:['setup']
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState:'.auth/user.json',
        //browserName: 'firefox'
       },
      //dependencies:['setup']
      //
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState:'.auth/user.json'},
      //dependencies:['setup']
    },
    {
      name: 'pageObjectFullScreen',
      testMatch:'usePageObjects.spec.ts',
      use:{
        viewport: {width:1920, height:1080}
      }
    },
    {
      name: 'regression',
      testIgnore: 'likesCounter.spec.ts',
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json'},
      dependencies: ['setup']
    },
    {
      name: 'likeCounter',
      testMatch:'likesCounter.spec.ts',
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json' },
      dependencies:['articleSetup']
    },

    {
      name: 'likeCounterGlobal',
      testMatch:'likesCounterGlobal.spec.ts',
      use: { ...devices['Desktop Chrome'], storageState:'.auth/user.json' },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },

  webServer:{
    command: 'npm run start',
    url: 'http://localhost:4200'
  }
});
