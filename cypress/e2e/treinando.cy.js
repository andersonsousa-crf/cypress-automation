describe('Teste basico', () => {
   it('Visitar a pagina do Google', () => {
    cy.visit('https://google.com')
    cy.title().should('include', 'Google')
   });

   it('Digitar no input', () => {
    cy.visit('https://google.com')
    cy.title().should('include', 'Google')
    cy.get('[name="q"]').type('Anderson QA')

   });

   it('Limpar o input', () => {
    cy.visit('https://google.com')
    cy.title().should('include', 'Google')
    cy.get('[name="q"]').type('Anderson QA')
    cy.get('[name="q"]').clear()
   });

   it('Digitar outro input', () => {
    cy.visit('https://google.com')
    cy.title().should('include', 'Google')
    cy.get('[name="q"]').type('Teste Cypress')
   });
   
});