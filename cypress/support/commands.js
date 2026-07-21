Cypress.Commands.add('login', (email, senha) => {

  cy.get('[data-test="username"]').type(email)
  cy.get('[data-test="password"]').type(senha)
  cy.get('[data-test="login-button"]').click()

})

Cypress.Commands.add('addProduct', (produto) => {

  cy.get(`[data-test="add-to-cart-${produto}"]`)
    .click()

})

Cypress.Commands.add('removeProduct', (produto) => {

  cy.get(`[data-test="remove-${produto}"]`)
    .click()

})