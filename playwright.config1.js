// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker, workers } from 'node:cluster';
import { channel } from 'node:diagnostics_channel';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config= ({
  testDir: './tests',
  retries:1,
  //workers:1,
  timeout:30*1000,
  expect: {
    timeout:5000
          },

  reporter:'html',
  projects:[{
    name:'edge',
  use: {
   browserName:'chromium' ,
   channel:'msedge',
   headless:false,
   screenshot:'on',
   trace:'on',
   
        },
      },

      {
        name:'chrome',
        use: {
   browserName:'chromium' ,
   channel:'chrome',
   headless:false,
   screenshot:'on',
   trace:'on',
        }}
 
      ]
});
module.exports=config

