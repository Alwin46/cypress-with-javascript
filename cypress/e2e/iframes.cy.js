
/*
cy.get('#outside-btn').click();          // Outside element

cy.frameLoaded('#myIframe');             // Load iframe
cy.iframe().find('#inside-btn').click(); // Inside iframe

cy.get('#outside-text').should('be.visible');  // Outside DOM

// Now go back inside the iframe again
cy.iframe().find('#another-inside-btn').click();
*/

describe('Test Suite', () => {

    //Using iframe plug in

    it('Test', () => {

        cy.visit('https://letcode.in/frame')
        cy.frameLoaded('#firstFr')
        cy.iframe('#firstFr').find('[name="fname"]').type('Alwin')
        cy.iframe('#firstFr').find('[name="lname"]').type('J')

        cy.iframe('#firstFr').within(() => {

            cy.frameLoaded('[src="innerframe"]')
            cy.iframe('[src="innerframe"]').find('[name="email"]').type('test@gamil.com')
        })
    });
});
