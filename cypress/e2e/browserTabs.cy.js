

describe('Test Suite', () => {


    //This is one approach to switch the tabs in browser
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://the-internet.herokuapp.com/windows')

        /* Here the cypress doesn't have the capablity to switch the tabs inside the browser, 
        We are able to handle that by removing the attribute the target from dom */

        cy.get('.example > a').invoke('removeAttr', 'target').click()

        //Getting back to previous URL
        cy.go('back')

    })


    //This is another one approach to switch the tabs in browser
    it('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://the-internet.herokuapp.com/windows')

        cy.get('.example > a').then((e) => {

            let url = e.prop('href')
            cy.visit(url)
        })

        cy.go('back')

    })
})