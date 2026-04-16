class LoginPage {
  visit() { 
    cy.visit('/');  // SauceDemo не требует /login
  }
  
  fillUsername(username) { 
    cy.get('#user-name').type(username);  // Правильный ID на SauceDemo
  }
  
  fillPassword(password) { 
    cy.get('#password').type(password);   // Правильный ID на SauceDemo
  }
  
  submit() { 
    cy.get('#login-button').click();      // Правильный ID кнопки
  }
  
  login(username, password) { 
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }
  
  getErrorMessage() { 
    return cy.get('[data-test="error"]'); // Сообщение об ошибке
  }
}

export default LoginPage;
