import LoginPage from '../pages/LoginPage';

describe('Регрессия: Авторизация', () => {
  const loginPage = new LoginPage();

  beforeEach(() => { 
    loginPage.visit(); 
  });

  it('Успешный вход с валидными данными', () => {
    loginPage.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');
  });

  it('Ошибка при неверном пароле', () => {
    loginPage.login('standard_user', 'wrong_password');
    loginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Username and password do not match');
  });

  it('Ошибка при пустом логине', () => {
    // Оставляем поле логина пустым, не вызывая .type()
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    loginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Username is required');
  });
});
