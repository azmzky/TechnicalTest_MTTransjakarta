import WebTablesPage from '../pages/WebTablesPage'

describe('Bulk Registration CSV', () => {

  it('Register all users from CSV', () => {

    WebTablesPage.visit()

    cy.fixture('users.csv').then((csvData) => {

      const rows = csvData.trim().split('\n')

      rows.slice(1).forEach((row) => {

        const [
  firstName,
  lastName,
  email,
  age,
  salary,
  department
] = row.split(',').map(item => item.trim())

        const user = {
          firstName,
          lastName,
          email,
          age,
          salary,
          department
        }
        console.log(user)

        WebTablesPage.clickAdd()

        WebTablesPage.fillForm(user)

        WebTablesPage.submit()

        WebTablesPage.verifyUser(user)

      })

    })

  })

})