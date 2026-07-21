describe('Desafio final', () => {
    it('Colocando em pratica tudo que aprendi hoje', () => {
    //Visitando site
    cy.visit('https://example.cypress.io/commands/actions')
    cy.contains('h1', 'Actions').should('be.visible')

    //Input
    cy.get('.action-email').type('andersonqa@teste.com')
    .should('have.value', 'andersonqa@teste.com')
    .clear()
    .should('have.value', '')
    .type('onovoemail@teste.com')
    .should('have.value', 'onovoemail@teste.com')

    //CheckBox Habilitado
    cy.get('[type="checkbox"]').eq(0)
    .should('not.be.disabled')
    .check()
    .should('be.checked')
    
    //CheckBox Desabilitado
    cy.get('[type="checkbox"]').eq(1)
    .should('be.disabled')
    .and('not.be.checked')
    });
});