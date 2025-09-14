

describe('Test Suite', () => {

    it('Test', () => {
        expect(true).to.equal(true)
    })

})

// 1. Execute test using "npx cypress open" : This will open in cypress test runner application, where the test gets executed.

/* 2. Execute test using "npx cypress run"  : This will run the tests in headless mode and able to see the test results in terminal,
      gets the default settings like testing type: e2e, browser{by default electron}, all spec files. */

/* 3. Execute test using "npx cypress run --headed" : This will run the cypress tests in headed mode with inbuild cypress test runner
      application and gets the default settings like testing type: e2e, browser{by default electron}, all spec files. */

// 4. Execute test using "npx cypress run --spec cypress/e2e/myTest.cy.js" : This will execute the specific file in e2e folder

// 5. Execute test using "npx cypress run --browser chrome" : This will execute the tests in chrome browser

// If we need multiple conditions from the terminal, we are able to use that also : npx cypress open --browser chrome --headed etc


/* when we run this : "npx cypress run" command this will execute the tests based on the configured project, If it is e2e the config file contains
   the e2e related config, In the case, It selects the e2e and go forward and select the electron as by default browserand run all spec files, 
   If we need to run the component we need to explicitly specify the name component following the "npx cypress run --component" then it looks 
   for the config related the componet testing inside the config file */

