
describe('Test Suite', () => {

    beforeEach('Before Test', () => {
        cy.visit('https://www.tutorialspoint.com/selenium/practice/webtables.php')
    })

    //To find the rows and columns from web tables
    it('Test 1', () => {
        cy.get('[class="table table-striped mt-3"] > tbody > tr').should('have.length', '5')
        cy.get('[class="table table-striped mt-3"] > thead > tr > th').should('have.length', '7')
    })


    //To assert or validate an specific cell date
    it('Test 2', () => {
        cy.get(':nth-child(3) > :nth-child(4)').contains('kierra@example.com')

    })

    //To log the cell datas from table randomly row by row
    it('Test 3', () => {
        cy.get('table tbody tr td').each(($cell, index) => {
            cy.log($cell.text())
        })
    })

    //To log the cell data from table structured row by row
    it.only('Test 4', () => {
        cy.get('table tbody tr').each(($row, rowIndex) => {
            cy.wrap($row).find('td').each(($cell, colIndex) => {
                cy.log(`Row ${rowIndex + 1}, Col ${colIndex + 1} = ${$cell.text()}`)
            })
        })
    })

})