describe('Desafio', () => {

    beforeEach(() => {
    cy.visit('commands/actions')
    cy.contains('h1', 'Actions').should('be.visible')
    });
    
    

it('Achando o id do email', () => {
  
  cy.get('#email1').type('email@teste.com')
  .should('have.value', 'email@teste.com')
  cy.get('[type="checkbox"]').first()
    .should('not.be.disabled')
    .check()
    .should('be.checked')
    cy.get('[type="checkbox"]').eq(1)
    .should('be.disabled')
    .and('not.be.checked')
});
});