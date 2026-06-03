import { test, expect } from '../src/fixtures/index';
import { filterUserPage } from '../src/pages/admin/admin_filter_user';
import users from '../src/test-data/users.json';


const passwords = {
  admin: process.env.ADMIN_PASSWORD!,
  student:process.env.STUDENT_PASSWORD!,
  invalid:process.env.INVALID_PASSWORD!,  

  
 
};

test.describe("Admin real desde home",() =>{
 
  test.beforeEach(async ({page, cookie,menu, Loginpage, dashboardpage}) => {
    await page.goto('/');
    await cookie.clickAcceptCookies();
    await menu.clickloginSection();
    await Loginpage.loginUser( users.adminUser.email, passwords.admin);
    await dashboardpage.isAdminLogged();
  
  });


test('test new_Blog', async ({ NewBlogPage, Adminpage}) => {
  const postTitle = `E2E Post ${Date.now()}`;
  await NewBlogPage.newBlog(postTitle, 'test blog');
  await Adminpage.BlogCreation(postTitle);

});


test('test send_email_to_user', async ({ SendEmailUserPage, Adminpage}) => {
  await SendEmailUserPage.sendEmailUser('testcomprauno@example.com');
  await Adminpage.emailenviado();
});

test('test filter users', async ({ Adminpage, FilterUserPage }) => {
  await FilterUserPage.filterUser('testcomprauno');
  await Adminpage.usersfilter();
});


})
