class WebTablesPage {

  visit() {
    cy.visit('https://demoqa.com/webtables')
  }

  clickAdd() {
    cy.get('#addNewRecordButton').click()
  }

  fillForm(user) {

    cy.get('#firstName').clear().type(user.firstName)
    cy.get('#lastName').clear().type(user.lastName)
    cy.get('#userEmail').clear().type(user.email)
    cy.get('#age').clear().type(user.age)
    cy.get('#salary').clear().type(user.salary)
    cy.get('#department').clear().type(user.department)

  }

  submit() {
    cy.get('#submit').click()
  }

  verifyUser(user) {

  cy.contains(user.firstName)
    .should('be.visible')

}

}

export default new WebTablesPage()