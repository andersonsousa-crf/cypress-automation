describe('Teste de login', () => {
it('Validando o login', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', 'inventory.html')
    });
  it.only('Login errado', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('sec2ret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]')
    .should('contain.text', 'Username and password do not')
    cy.get('[data-test="login-button"]')
    .should('have.value', 'Login')
    cy.url().should('not.include', 'inventory.html')
  }); 
});