describe('Test Suite', () => {


    //Simple mouse hover
    it.skip('Test 1', () => {

        cy.viewport(1700, 900)
        cy.visit('https://demo.nopcommerce.com/')
        cy.get('[href="/desktops"]').should('not.be.visible')
        cy.get('.notmobile > :nth-child(1) > [href="/computers"]').trigger('mouseover').click()
        cy.get('[href="/desktops"]').should('be.visible')
    })


    //Right click mouse
    it.skip('Test 2', () => {
        cy.viewport(1700, 900)
        cy.visit('https://swisnl.github.io/jQuery-contextMenu/demo.html')
        cy.get('.context-menu-icon-copy').should('not.be.visible')
        cy.get('.context-menu-one').trigger('contextmenu')
        //cy.get('.context-menu-one').rightclick() < We can do this by calling the rightclick function directly
        cy.get('.context-menu-icon-copy').should('be.visible')
    })

    //Double click mouse
    it.skip('Test 3', () => {
        cy.viewport(1700, 900)
        cy.visit('https://testautomationpractice.blogspot.com/')
        cy.get('#field2').should('not.have.value')
        cy.get('#HTML10 > .widget-content > button').trigger('dblclick')
        //cy.get('#HTML10 > .widget-content > button').dblclick() < We can do this by calling the dblclick function directly
        cy.get('#field2').should('have.value', 'Hello World!')
    })

    //Drag and drop using external package
    it.skip('Test 4', () => {

        cy.viewport(1700, 900)
        cy.visit('https://testautomationpractice.blogspot.com/')
        cy.get('#draggable').drag('#droppable', { force: true }) //{ force: true 

        /*
        { force: true } in Cypress is used to force an action (like click, drag, type, etc.) even when Cypress thinks the element is not ready — for example,4
          if it's: not visible on screen, outside the viewport, covered by another element, disabled,

          Why Cypress blocks actions by default ?
          Cypress tries to act like a real user. It won't let you click or drag things that a user couldn't actually interact with.
          So if an element is hidden or overlapped, Cypress throws an error like: not visible, not interactable or overlapped by another element

          To  Avoid that we are able to use this {force:true} to tell cypress, Despite of these things we can move forward by interacting those elements
         */
    })

    //Mouse scrolling
    it('Test 5', () => {

        cy.viewport(1700, 900)
        cy.visit('https://testautomationpractice.blogspot.com/')
        // cy.get('#HTML8').scrollIntoView({ duration: 4000 }) // > forward
        // cy.get('.post-title > a').scrollIntoView({ duration: 2000 }) // > backward
    })
});