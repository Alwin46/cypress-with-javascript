

describe('Test Suite', () => {

    it('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://testautomationpractice.blogspot.com/')

        cy.get('#sunday').should('be.visible')

        cy.get('#sunday').check().should('be.checked')

        cy.get('#sunday').uncheck().should('not.be.checked')



        //To select all checkboxes :

        cy.get('[type="checkbox"]').check().should('be.checked')
        cy.get('[type="checkbox"]').uncheck().should('not.be.checked')


        //To select the first one in the multiple checkboxes 

        cy.get('[type="checkbox"]').first().check()

        //To select the last one in the multiple checkboxes 

        cy.get('[type="checkbox"]').last().check()


    })
})