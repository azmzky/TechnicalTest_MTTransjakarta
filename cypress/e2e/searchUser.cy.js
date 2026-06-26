import WebTablesPage from '../pages/WebTablesPage'

describe('Search User', () => {

  it('Should search registered user', () => {

    const user = {
  
    firstName: 'Budi',
  
    lastName: 'Santoso',
  
    email: `budi${Date.now()}@test.com`,
  
    age: '25',
  
    salary: '5000',
  
    department: 'IT'
}
WebTablesPage.visit()

WebTablesPage.clickAdd()

WebTablesPage.fillForm(user)

WebTablesPage.submit()

WebTablesPage.verifyUser(user)

WebTablesPage.searchUser(user.email)

WebTablesPage.verifySearchResult(user.email)

  })

})