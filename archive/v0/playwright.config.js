import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',testMatch:'**/*.spec.js',use:{baseURL:'http://127.0.0.1:4173',headless:true},webServer:{command:'node server.js',url:'http://127.0.0.1:4173',reuseExistingServer:true},timeout:120_000});
