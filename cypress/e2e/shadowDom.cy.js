
describe('Test Suite', () => {

    it('Test', () => {
        cy.viewport(1700, 900)
        cy.visit('https://letcode.in/shadow')
        cy.get('#open-shadow').shadow().find('#fname').type('Alwin')
    })
});4



/* 
Cypress origin error :

This error happens because of a browser security feature called the Same-Origin Policy. This policy prevents a script or web page from one origin (domain, protocol, and port) from interacting with another origin.

Here's why you encounter the error in Cypress:

Initial Origin: Your test starts on https://aliceblue.instaoptions.in.

Navigation: An action in your test (like a button click) causes the browser to navigate to a new, different origin: https://ant.aliceblueonline.com.

The Conflict: Cypress, which is a script running on the initial origin, can't directly access or control the new page's content. By default, it "times out" because it's still waiting for a command to finish on the old origin, even though the page has already moved.

The cy.origin() command is Cypress's solution to this. It tells Cypress to switch its context to the new domain, allowing it to bypass the Same-Origin Policy and continue executing commands on the new page.
*/