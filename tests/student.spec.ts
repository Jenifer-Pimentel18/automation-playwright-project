import { test, expect } from '../src/fixtures/index';
import users from '../src/test-data/users.json'

const passwords = {
  admin: process.env.ADMIN_PASSWORD!,
  student:process.env.STUDENT_PASSWORD!,
  invalid:process.env.INVALID_PASSWORD!,
};

test.describe ("student flujo real desde home",() =>{
 
  test.beforeEach(async ({page, cookie,menu, Loginpage, dashboardpage}) => {
    await page.goto('/');
    await cookie.clickAcceptCookies();
    await menu.clickloginSection();
    await Loginpage.loginUser( users.studentUser.email, passwords.student);
    await dashboardpage.isStudentLogged();
  
  });

test('test student login and course access', async ({ EnrolledCoursePage, Studentpage }) => {
  await  EnrolledCoursePage.enrolledCourse();
  await Studentpage.nameCurso();



})
})
