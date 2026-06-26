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

    cy.contains(user.lastName)
      .should('be.visible')

    cy.contains(user.email)
      .should('be.visible')
  }

  // ==========================
  // SEARCH
  // ==========================

  searchUser(keyword) {
    cy.get('#searchBox')
      .clear()
      .type(keyword)
  }

 verifySearchResult(keyword) {

  cy.get('#searchBox')
    .should('have.value', keyword)

  cy.contains(keyword)
    .should('be.visible')

}

  // ==========================
  // EDIT
  // ==========================

  clickEdit() {
    cy.get('[title="Edit"]')
      .click()
  }

  updateSalary(newSalary) {
    cy.get('#salary')
      .clear()
      .type(newSalary)
  }

  verifyUpdatedSalary(newSalary) {
    cy.get('.rt-tbody')
      .should('contain', newSalary)
  }

  // ==========================
  // DELETE
  // ==========================

  clickDelete() {
    cy.get('[title="Delete"]')
      .click()
  }

  verifyUserDeleted(email) {
    cy.get('#searchBox')
      .clear()
      .type(email)

    cy.get('.rt-noData')
      .should('contain', 'No rows found')
  }

}

export default new WebTablesPage()