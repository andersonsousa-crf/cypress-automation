describe('Login', () => {

    beforeEach(() => {
cy.visit('https://www.saucedemo.com/');
cy.login('standard_user', 'secret_sauce')
cy.url().should('include', 'inventory.html')
});

it('Validando os produtos', () => {

cy.get('.inventory_item')
  .should('have.length', 6)

cy.get('.inventory_item')
  .first().should('contain', 'Sauce Labs Backpack')

  cy.addProduct('sauce-labs-backpack')
  cy.removeProduct('sauce-labs-backpack')
  cy.addProduct('sauce-labs-backpack')    
});

it('Adicionando mais coisa no carrinho', () => {
 cy.get('.inventory_item').first()
  .should('contain', 'Sauce Labs Backpack')

  cy.addProduct('sauce-labs-backpack')

  cy.get('.inventory_item').eq(1)
  .should('contain', 'Sauce Labs Bike Light')

  cy.addProduct('sauce-labs-bike-light')

  cy.get('.shopping_cart_badge')
  .should('contain.text', '2').click()

  cy.get('.cart_item')
  .should('have.length', 2)   
});
}); 
