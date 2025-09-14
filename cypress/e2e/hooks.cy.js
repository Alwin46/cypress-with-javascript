

/* 
before()	Runs once before all tests in a describe() block.

after()	Runs once after all tests in a describe() block.

beforeEach()	Runs before each test in the describe() block.

afterEach()	Runs after each test in the describe() block.
*/

describe('Test Suite', () => {

    // Run once before all tests
    before(() => {
        cy.log('Before all tests');
    });


    // Run once after all tests
    after(() => {
        cy.log('After all tests');
    });

    // Run before each test
    beforeEach(() => {
        cy.log('Before each test');
    });


    // Run after each test
    afterEach(() => {
        cy.log('After each test');
    });


    it('Test Case 1', () => {
        cy.log('Test 1')
    });


    it('Test Case 2', () => {
        cy.log('Test 2')
    });

});


/*

output will be :
----------------

Before all tests

Before each test

Test 1

After each test

Before each test

Test 2

After each test

After all tests

*/


//Test control functions

/* 

it.only — Run Only This Test
----------------------------

it.only('should run only this test', () => {

  cy.log('This test will run');

});

it('should NOT run this test', () => {

  cy.log('This test is skipped');

});


it.skip — Skip This Test
------------------------

it.skip('this test will be skipped', () => {

  cy.log('This will NOT run');

});

it('this test will run', () => {

  cy.log('This will run');

});

*/


