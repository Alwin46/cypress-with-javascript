

describe('Test Suite', () => {

    it('Test', () => {

        /* "cy.get()" This is the method of cypress "get" to locate the locators using the css selectors

        css selectors :
        -------------
        tag id              syntax : # 'id value'
        tag class           syntax : . 'class value'
        tag attribute       syntax : [attribute='value']
        tag class atrribute syntax : class[attribute='value']


        Here when we use this selectors with tag, that is optional for examble "input#idName" or "#idName"


        ID                   : cy.get('#textbox')

        Attribute            : cy.get('[name='textbox']')

        Class                : cy.get('.classValue') : need to use the class attribute value

        Class Attribbute     : cy.get('.classValue[name='textbox']')


                            OR
                            
        ID                   : cy.get('input#textbox')

        Attribute            : cy.get('input[name='textbox']')

        Class                : cy.get('input.classValue') : need to use the class attribute value

        Class Attribbute     : cy.get('input.classValue[name='textbox']')



        Xpath - need to install as external package from npn and need to set in config file
        -----

        cy.xpath('/html/body/div[1]/ul/li[2]/a') = absolute Xpath

        cy.xpath('//input[@id='username']')      = relative Xpath

        Need to learn about the support folder and files like e2e and commands and understand why we need to add this package to it ?
        Need to learn about how to file multiple elements and interact with that ?

         */
    })
})