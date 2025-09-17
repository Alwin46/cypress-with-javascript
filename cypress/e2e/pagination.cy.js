
describe('Test Suite', () => {

    before('Before Test', () => {
        cy.visit('https://testautomationpractice.blogspot.com/')
    })

    //To fetch all cell date from tables with pagination
    it('Test 1', () => {

        cy.get('#pagination li a').each(($pageLink, pageIndex) => {

            // click the page number
            cy.wrap($pageLink).click()

            // wait for table to refresh
            cy.wait(1000)

            // now extract table data for this page
            cy.get('#productTable tbody tr').each(($row, rowIndex) => {
                cy.wrap($row).find('td').each(($cell, colIndex) => {
                    cy.log(`Page ${pageIndex + 1} | Row ${rowIndex + 1}, Col ${colIndex + 1} = ${$cell.text()}`)
                })
            })
        })
    })

    //Simple Pagination Flow
    it.only('Test 2', () => {

        cy.get('#pagination li a').each(($pageLink) => {
            cy.wrap($pageLink).click()
        })

    })

})