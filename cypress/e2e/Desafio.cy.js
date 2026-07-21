describe('Desafio input', () => {

  beforeEach(() => {
    cy.visit('commands/actions')
    cy.contains('h1', 'Actions').should('be.visible')
  });

  it('Valida se carregou a página', () => {
    cy.contains('h1', 'Actions').should('be.visible')
  });

  it('Digitar no input', () => {
    cy.get('.action-email')
      .type('anderson@teste.com')
      .should('have.value', 'anderson@teste.com')
  });

  it('Limpar o input', () => {
    cy.get('.action-email')
      .type('anderson@teste.com')
      .clear()
      .should('have.value', '')
  });

  it('Digitar outro valor', () => {
    cy.get('.action-email')
      .type('andersoncypress@teste.com')
      .should('have.value', 'andersoncypress@teste.com')
  });

});