
import LoginPage from "../pageObjects/login"

//Page object model test 
describe('Test Suite', () => {

    it('Test', () => {

        cy.fixture('user.json').then((data) => {

            cy.viewport(1700, 900)
            LoginPage.visitSite()
            LoginPage.login(data.username,data.password)
            LoginPage.submit().click()
            LoginPage.profileBtn().click()
            LoginPage.logoutBtn().click()
            
        })
    })
})
