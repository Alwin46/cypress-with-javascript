


describe('Test Suite', () => {

    it('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/radio')

        //Verify the availablity of the element
        cy.get('#yes').should('be.visible')

        //Check the radio button and verify, is it selected or not
        cy.get('#yes').check().should('be.checked')

        cy.get('#no').should('be.visible')

        cy.get('#no').check().should('be.checked')

        cy.get('#yes').should('not.be.checked')

    })
})