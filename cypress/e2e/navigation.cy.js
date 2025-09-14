
describe('Test Suite', () => {

    it('Test', () => {

        cy.visit('https://www.opencart.com/')
        cy.get('.nav > :nth-child(3) > a').click()

        //This is the way to go forward and bacckward
        cy.go('back')
        cy.go('forward')

        //This is the way to go forward and bacckward using numbers (-1 & 1)
        cy.go(-1)
        cy.go(1)
    })
})