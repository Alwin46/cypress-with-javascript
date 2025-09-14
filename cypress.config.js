const { defineConfig } = require("cypress");

module.exports = defineConfig({

  // This report is only applicable, when we use the cypress run (CLI)
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    overwrite: true,
    html: true,
    json: false
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    viewportWidth: 1700,
    viewportHeight: 900,
  },
});


