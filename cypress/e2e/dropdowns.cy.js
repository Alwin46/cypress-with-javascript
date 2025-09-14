

describe('Test Suite', () => {

    it.skip('Test', () => {

        //To interact with select tag dropdowns

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/dropdowns')

        cy.get('#fruits').select('Apple').should('have.value', '0') // <= Assertion

    })


    it.skip('Test', () => {

        //To interact with bootstrap dropdowns

        cy.viewport(1700, 900)

        cy.visit('https://www.dummyticket.com/dummy-ticket-for-visa-application/')

        cy.get('#select2-billing_country-container').click()

        cy.get('.select2-search__field').click()

        cy.get('.select2-search__field').type('ireland').type('{enter}')

        cy.get('#select2-billing_country-container').should('have.text', 'Ireland') // <= Assertion

    })


    it.skip('Test', () => {

        //To interact with the static suggested dropdowns

        cy.viewport(1700, 900)

        cy.visit('https://www.wikipedia.org/')

        cy.get('#searchInput').type('delhi')

        cy.get('.suggestion-title').contains('Delhi Sultanate').click()
    })


    it.skip('Test', () => {

        //To interact with the dynamic suggestions dropdowns (1)

        cy.viewport(1700, 900)

        cy.visit('https://www.google.com/')

        cy.get('[name="q"]').type('Avengers')

        // Cypress will automatically retry until an element containing "Avengers: Doomsday" is visible and clickable
        cy.contains('div.wM6W7d>span', 'Avengers: Doomsday').click()

    })

    it.skip('Test', () => {

        //To interact with the dynamic suggestions dropdowns (2)

        cy.viewport(1700, 900)

        cy.visit('https://www.google.com/')

        cy.get('[name="q"]').type('Avengers')

        // Get the element, ensure it's visible, then click
        cy.get('div.wM6W7d>span')
            .contains('Avengers: Doomsday') // Filter by text
            .should('be.visible')          // Ensure it's visible before clicking
            .click()
    })

    it('Test', () => {

        //To interact with the dynamic suggested dropdowns (3)

        cy.viewport(1700, 900)

        cy.visit('https://www.google.com/')

        cy.get('[name="q"]').type('Avengers')

        cy.get('div.wM6W7d>span').each(($getValue, index, $list) => {  //Here this "div.wM6W7d > span" represents => all span inside that div class

            if ($getValue.text() == 'Avengers: Doomsday') {

                cy.wrap($getValue).click()
            }
        })
    })
})