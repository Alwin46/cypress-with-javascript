

describe('Test Suite', () => {

    //Simple file upload
    it.skip('Test 1', () => {

        cy.viewport(1700, 900)
        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#file-upload').attachFile('test.txt')
        cy.get('#file-submit').click()
        cy.get('#uploaded-files').should('contain', 'test.txt')
    })

    //Simple file upload with rename
    it.skip('Test 2', () => {
        cy.viewport(1700, 900)
        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#file-upload').attachFile({ filePath: 'test.txt', fileName: 'myfile.txt' })
        cy.get('#file-submit').click()
        cy.get('#uploaded-files').should('contain', 'myfile.txt')
    })

    //Drag and drop file upload
    it.skip('Test 3', () => {
        cy.viewport(1700, 900)
        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#drag-drop-upload').attachFile('test.txt', { subjectType: 'drag-n-drop' })
        cy.get('#drag-drop-upload > .dz-preview > .dz-details > .dz-filename > span').should('contain', 'test.txt')
    })

    //Upload multiple files
    it.skip('Test 4', () => {
        cy.viewport(1700, 900)
        cy.visit('https://davidwalsh.name/demo/multiple-file-upload.php')
        cy.get(':nth-child(6) > strong').should('contain', 'Files You Selected:')
    })

    it('Test 5', () => {
        cy.viewport(1700, 900)

    })
})