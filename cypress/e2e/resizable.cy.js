describe('Resizable Test', () => {

  it('Should resize box to 400 x 200', () => {

    cy.visit('https://demoqa.com/resizable')

    cy.get('#resizableBoxWithRestriction')
      .invoke('css', {
        width: '400px',
        height: '200px'
      })

    cy.get('#resizableBoxWithRestriction')
      .should('have.css', 'width', '400px')

    cy.get('#resizableBoxWithRestriction')
      .should('have.css', 'height', '200px')

  })

})