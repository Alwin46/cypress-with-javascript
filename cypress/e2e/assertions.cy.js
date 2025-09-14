

/* 

Implicit assertons
------------------

// Direct cypress command usage
// Chained cypress command usage
// keywords to assert inside the (should) and (and)

should() & and() : Chained .and() is just another .should()


Explicit assertions
-------------------

Expect() - BDD style
Assert() - TDD style

*/

describe('Test Suite', () => {

    it('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('http://www.google.co.in')
        cy.title().should('eq', 'Google')

    })
})
