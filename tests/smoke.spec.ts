import { test, expect } from '../src/fixtures/index';
import users from '../src/test-data/users.json'


const passwords = {
  admin: process.env.ADMIN_PASSWORD!,
  student:process.env.STUDENT_PASSWORD!,
  invalid:process.env.INVALID_PASSWORD!,
};

test.describe("Admin - Smoke test",() => {


  test.beforeEach( async ({page, cookie, menu, Loginpage, dashboardpage}) => {
    await page.goto('/');
    await cookie.clickAcceptCookies();
    await menu.clickloginSection();
    await Loginpage.loginUser(users.adminUser.email, passwords.admin);
    await dashboardpage.isAdminLogged();
  });

test('Admin filter users', async ({ Adminpage, FilterUserPage }) => {
  await FilterUserPage.filterUser('testcomprauno');
  await Adminpage.usersfilter();
});

test('Admin new blog', async ({ NewBlogPage, Adminpage }) => {
  const postTitle = `E2E Post ${Date.now()}`;
  await NewBlogPage.newBlog(postTitle, 'test blog');
  await Adminpage.BlogCreation(postTitle);
});

});

test.describe("Student - Smoke test",() => {


  test.beforeEach( async ({page, cookie, menu, Loginpage, dashboardpage}) => {
    await page.goto('/');
    await cookie.clickAcceptCookies();
    await menu.clickloginSection();
    await Loginpage.loginUser(users.studentUser.email, passwords.student);
    await dashboardpage.isStudentLogged();
  });

test('Student see enrolled course', async ({ EnrolledCoursePage, Studentpage }) => {
   await EnrolledCoursePage.enrolledCourse();
   await Studentpage.nameCurso();
});

});

