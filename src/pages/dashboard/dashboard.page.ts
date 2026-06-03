import { expect, Page } from "@playwright/test";
import { dashboradLocators as L } from "./dashboard.locators";
export class Dashboardpage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async isAdminLogged(){
        await expect(this.page).toHaveURL(L.urlAdmin);
    }

    async isStudentLogged(){
       await expect(this.page).toHaveURL(L.urldashboard);
    }
    async isStudentNotLogged(){
       await expect(this.page).toHaveURL(L.urlLogin);
    }
   
}
