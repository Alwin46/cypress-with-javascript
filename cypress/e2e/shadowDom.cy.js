
describe('Test Suite', () => {

    before('Before Test',()=>{
        cy.viewport(1700, 900)
        cy.visit('https://letcode.in/shadow')
    })

    it('Test 1', () => {

        /* 
        <div id="open-shadow" class="control">
         #shadow-root (open)
        </div>
         */

        cy.get('#open-shadow')
        .shadow()
        .find('#fname')
        .type('Alwin')

        /* 
        <my-web-component>
         #shadow-root (closed)
        </my-web-component>
         */

        cy.get('my-web-component')
        .shadow()
        .find('#fname')
        .type('Alwin')
    })
});