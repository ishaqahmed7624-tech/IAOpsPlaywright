// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker, workers } from 'node:cluster';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config= ({
  testDir: './tests',
  testMatch:'**/*.spec.js',
  retries:0,
  //workers:1,
  timeout:30*1000,
  expect: {
    timeout:5000
          },

  reporter:'html',
  
  use: {
   browserName:'chromium' ,
   headless:false,
   screenshot:'on',
   trace:'on',
        },
 
  
});
module.exports=config

