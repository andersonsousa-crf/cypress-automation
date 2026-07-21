describe('Login completo', () => {

beforeEach(() => {
   cy.visit('https://www.saucedemo.com/')
        .contains('Swag Labs').should('exist') 
})

    it('Validando login', () => {
        cy.login('standard_user', 'secret_sauce')
        cy.url().should('include', 'inventory.html')

    })

    it.only('User errado', () => {
        cy.login('anderson', 'teste')
        cy.get('[data-test="error"]').should('contain.text', ('Epic sadface: Username and password'))
    })
})