import WebTablesPage from '../pages/WebTablesPage'

describe('Negative Registration', () => {

  beforeEach(() => {
    WebTablesPage.visit()
    WebTablesPage.clickAdd()
  })

  it('Should not submit empty first name', () => {

    cy.get('#lastName').type('Wijaya')
    cy.get('#userEmail').type('test@test.com')
    cy.get('#age').type('25')
    cy.get('#salary').type('5000')
    cy.get('#department').type('IT')

    cy.get('#submit').click()

    cy.get('#firstName:invalid')
      .should('exist')

  })

  it('Should not accept invalid email', () => {

    cy.get('#firstName').type('Andi')
    cy.get('#lastName').type('Wijaya')
    cy.get('#userEmail').type('invalid email')

    cy.get('#age').type('25')
    cy.get('#salary').type('5000')
    cy.get('#department').type('IT')

    cy.get('#submit').click()

    cy.get('#userEmail:invalid')
      .should('exist')

  })
  it('Should not submit empty age', () => {

  cy.get('#firstName').type('Andi')
  cy.get('#lastName').type('Wijaya')
  cy.get('#userEmail').type('andi@test.com')

  cy.get('#salary').type('5000')
  cy.get('#department').type('IT')

  cy.get('#submit').click()

  cy.get('#age:invalid')
    .should('exist')

})

})