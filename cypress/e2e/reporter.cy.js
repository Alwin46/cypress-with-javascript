

/* reporterOptions: {
  reportDir: 'your/custom/path',         // Custom directory for report files
  reportFilename: 'my-report'           // Custom filename for the report (without extension)
} */

/* 
Mocha awesome reporter 
----------------------
1. This only workes when we use the cypress run
2. :
 mocha awesome - Single Machine, Multiple Specs: If you're running multiple spec files (tests) on a single machine in cypress run, mochawesome will generate both HTML and JSON reports for you.
 mochawesome-merge - Scenario: If you run tests on multiple machines, Docker containers, or in a distributed environment (such as Cypress Dashboard or CI pipelines like Jenkins), each test run produces its own separate JSON report.
 mochawesome-report-generator - :
 If you've run tests in parallel (or in multiple sessions), you may have multiple JSON files. The purpose of mochawesome-merge is to merge these JSON files into one unified JSON file.

 After merging the JSON files, mochawesome-report-generator is used to generate the final HTML report from this merged JSON file.

 workflow
 --------
 1. Run Tests in Parallel: This generates multiple JSON files, one for each worker/test instance.

 2. Merge the JSON Files: Use mochawesome-merge to combine the individual JSON files into one.

 3. Generate the HTML Report: Use mochawesome-report-generator to convert the merged JSON into a consolidated, viewable HTML report.
*/

const { defineConfig } = require('cypress');

module.exports = defineConfig({
    reporter: 'mochawesome',
    reporterOptions: {
        reportDir: 'cypress/reports/mochawesome', // Directory for storing the report
        overwrite: true,                          // Overwrite existing reports (true/false)
        html: true,                               // Generate HTML report (true)
        json: false,                              // Generate JSON file (set to false if not needed)
        reportTitle: 'My Cypress Report',         // Custom title for the report
        reportPageTitle: 'Cypress Test Results',  // Title for the browser tab
        inlineAssets: true                        // Inline CSS/JS (creates a single .html file)
    },
    e2e: {
        // your other test configurations
    }
});
