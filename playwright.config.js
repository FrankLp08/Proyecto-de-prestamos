const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./tests",
    reporter: "html",
    use: { baseURL: "http://localhost:3000" },
    webServer: { command: "node server.js", url: "http://localhost:3000", reuseExistingServer: true }
});
