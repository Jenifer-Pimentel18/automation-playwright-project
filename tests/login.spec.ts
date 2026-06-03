import { test, expect } from '../src/fixtures/index';
import users from '../src/test-data/users.json'

const passwords = {
  admin: process.env.ADMIN_PASSWORD!,
  student:process.env.STUDENT_PASSWORD!,
  invalid:process.env.INVALID_PASSWORD!,
};

test.describe("login-flujo real desde home",() =>{
 
  test.beforeEach(async ({page, cookie,menu}) => {
    await page.goto('/');
    await cookie.clickAcceptCookies();
    await menu.clickloginSection();
  
  });

  
  test('Login Admin', async ({ Loginpage, dashboardpage }) => {
    await Loginpage.loginUser( users.adminUser.email, passwords.admin);
    await dashboardpage.isAdminLogged();
});
  test('Login Student', async ({ Loginpage, dashboardpage }) => {
    await Loginpage.loginUser( users.studentUser.email, passwords.student);
    await dashboardpage.isStudentLogged();
});
  test('Not valid User', async ({ Loginpage, dashboardpage }) => {
    await Loginpage.loginUser( users.notvalidUser.email, passwords.invalid);
    await dashboardpage.isStudentNotLogged();
});
  
})

