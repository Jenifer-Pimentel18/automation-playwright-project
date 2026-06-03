import { loginpage } from '../pages/login/login.page';
import { cookies } from '../components/cookiesModal/cookies';
import { navBar } from '../components/navbar/navbar';
import { Dashboardpage } from '../pages/dashboard/dashboard.page';
import { test as base } from '@playwright/test';
import { newBlogPage } from '../pages/admin/admin_Blog.page';
import { enrolledCoursePage } from '../pages/student/student_course.page';
import { filterUserPage } from '../pages/admin/admin_filter_user';
import { sendEmailUserPage } from '../pages/admin/admin_email_users.page';
import { adminpage } from '../pages/admin/admin.page';
import { studentpage } from '../pages/student/student.page';


type PageFixtures = {
  Loginpage:loginpage;
  cookie:cookies;
  menu:navBar;
  dashboardpage: Dashboardpage;
  NewBlogPage: newBlogPage;
  SendEmailUserPage: sendEmailUserPage;
  FilterUserPage: filterUserPage;
  EnrolledCoursePage: enrolledCoursePage;
  Adminpage: adminpage;
  Studentpage: studentpage;


}

export const test = base.extend<PageFixtures> (
    {
        Loginpage: async({ page }, use) => {
            await use(new loginpage(page));
        },

        dashboardpage: async({ page }, use) => {
            await use(new Dashboardpage(page));
        },

        menu: async({ page }, use) => {
            await use(new navBar(page));
        },

        cookie: async({ page }, use) => {
            await use(new cookies(page));
        },

        NewBlogPage: async({ page }, use) => {
            await use(new newBlogPage(page));
        },
      
        SendEmailUserPage: async({ page }, use) => {
            await use(new sendEmailUserPage(page));
            
        },
        FilterUserPage: async({ page }, use) => {
            await use(new filterUserPage(page));
        },
        EnrolledCoursePage: async({ page }, use) => {
            await use(new enrolledCoursePage(page));
        },
        Adminpage: async({ page }, use) => {
            await use(new adminpage(page));
        },
        Studentpage: async({ page }, use) => {
            await use(new studentpage(page));
        }

    }
);

export { expect } from '@playwright/test';