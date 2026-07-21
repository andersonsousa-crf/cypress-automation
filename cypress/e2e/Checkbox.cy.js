describe('Checkbox', () => {
    it('Clicando no checkbox', () => {
        cy.visit('https://example.cypress.io/commands/actions');
        cy.contains('h1', 'Actions').should('be.visible')
        cy.get('[type="checkbox"]').eq(1).should('be.disabled')

    });
    
    it('Testando o check valido', () => {
    cy.visit('https://example.cypress.io/commands/actions');
    cy.contains('h1', 'Actions').should('be.visible')
    cy.get('[type="checkbox"]').first()
    .should('not.be.disabled')
    .check()
    .should('be.checked')
    });

    it('Testando mais checkbox', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.contains('h1', 'Action')
    .should('be.visible')
    cy.get('[type="checkbox"]').eq(0)
        .should('not.be.disabled')
        .check()
        .should('be.checked')
    });

    it.only('Testando o desabilitado', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.contains('h1', 'Action')
    .should('be.visible')
    cy.get('[type="checkbox"]').eq(1)
    .should('be.disabled')
    });
});