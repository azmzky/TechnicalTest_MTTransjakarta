describe('Droppable Test', () => {

  it('Should drag and drop successfully', () => {

    cy.visit('https://demoqa.com/droppable')

    cy.get('#draggable')
      .drag('#droppable')

    cy.wait(2000)

    cy.get('#droppable')
      .invoke('text')
      .then(text => {

        cy.log('TEXT = ' + text)

      })

  })

})