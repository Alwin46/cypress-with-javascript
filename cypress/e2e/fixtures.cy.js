

describe('Test Suite', () => {

    //Direct fixture access (Load fixture inside the it block)
    /*  it.skip('Test 1 simple fixture', () => {
 
         cy.fixture('user.json').then((data) => {
             cy.viewport(1700, 900)
             cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
             cy.get('[name="username"]').type(data.username)
             cy.get('[name="password"]').type(data.password)
             cy.get('[type="submit"]').click()
         })
     }) */

    // let userdata;

    // Using the hook to load the fixture globally
    /* before('Before Test', () => {

        cy.fixture('user.json').then((data) => {
            userdata = data
        })
    }) */

    /*  it.skip('Test 2', () => {
 
         cy.viewport(1700, 900)
         cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
         cy.get('[name="username"]').type(userdata.username)
         cy.get('[name="password"]').type(userdata.password)
         cy.get('[type="submit"]').click()
     }) */


    it('Test 3', () => {
        cy.viewport(1700, 900)

        cy.fixture('users.json').then((data) => {

            data.forEach((userdata) => {

                cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

                cy.get('[name="username"]').type(userdata.username)
                cy.get('[name="password"]').type(userdata.password)
                cy.get('[type="submit"]').click()

                if (userdata.username === 'Admin' && userdata.password === 'admin123') {
                    cy.wait(2000)
                    cy.get('.oxd-userdropdown-img').click()
                    cy.get(':nth-child(4) > .oxd-userdropdown-link').click()

                } else {
                    cy.get('.oxd-alert-content > .oxd-text').should('have.text', 'Invalid credentials')
                }
            });
        })
    })
})