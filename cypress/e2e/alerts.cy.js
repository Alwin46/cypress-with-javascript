
describe('Test Suite', () => {


    // This one is used for simple alert and the "cy.on" and "window:alert" works as an listner for the alert 
    // This "window:alert", "window:confirm" only works for responsible alerts


    //Simple alert handle
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        cy.on('window:alert', (str) => {

            expect(str).to.equal('Hey! Welcome to LetCode')
        })

        /* 
        The button simple alert is not stable, like not present properly, so that used the wait, else it clicks the button twice or else
        or
        Need to use assertions : cy.get('#accept').should('have.text', 'Simple Alert').click() before click
         */
        cy.wait(1000)

        cy.get('#accept').click()
    })


    //Confirm alert ok
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        cy.on('window:confirm', (msg) => {
            expect(msg).to.equal("Are you happy with LetCode?")
            return true // When we return true here, it clicks the ok button
        })

        cy.wait(1000)

        cy.get('#confirm').click()
    })



    //Confirm alert cancel
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        cy.on('window:confirm', (msg) => {
            expect(msg).to.equal("Are you happy with LetCode?")
            return false // When we return true here, it clicks the ok button
        })

        cy.wait(1000)

        cy.get('#confirm').click()
    })


    //prompt alert with automatically clicks the ok button, when we return the string
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        // Stub the prompt before it is triggered
        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('Alwin')
        })

        // Trigger the prompt
        cy.get('#prompt').click()

        cy.get('.notification.is-info > p')
            .invoke('text')
            .then((text) => {
                cy.log('Text content is:', text)
                expect(text).to.contain('Your name is: Alwin')
            })
    })


    //prompt alert with automatically clicks the cancel button, when we return the null
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        // Stub the prompt before it is triggered
        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns(null)
        })

        cy.wait(1000)

        // Trigger the prompt
        cy.get('#prompt').click()
    })


    //Interacting with modal box
    it.skip('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://letcode.in/alert')

        cy.get('#modern').click()

        cy.get('.card-content > p').should('contain', 'Modern Alert - Some people address me as sweet alert as well')

        cy.get('[aria-label="close"]').click()

    })

    //Basic authentication popup

    /*
    When we interact with this type of basic auth, That popup gets shown but thats are not shown from the dom (cypress not able to interact with that)
 
    that are related to browser level, cypress handles the url to hit like this behind the scene :"https://admin:admin@the-internet.herokuapp.com/basic_auth",
 
    If we don't provide the credentials with the cypress code, for this basic auth it doesn't properly bypass that code and convert to hit properly It gets into 
 
    401 unauthorized, it is equal to clicking the cancel button in basic auth
 
    */


    //This code is equalent to  giving credentials and clicking the sign in button
    it('Test', () => {

        cy.viewport(1700, 900)

        cy.visit('https://the-internet.herokuapp.com/basic_auth', {
            auth: {
                
                username: "admin",
                password: "admin"
            }
        })

    })
})
