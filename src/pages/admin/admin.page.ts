import { expect, Page } from "@playwright/test";
import { adminLocators as L  } from "./admin.locators";

export class adminpage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async BlogCreation(postTitle: string){
        await expect(this.page.getByRole(L.roles.blogcreation.role, { name: L.roles.blogcreation.name(postTitle) })).toBeVisible({ timeout: 2000 });
        //await expect.soft(this.page.getByText('draft').first()).toBeVisible({ timeout: 2000 });
        //await expect.soft(this.page.getByRole('link', { name: 'Editar' }).first()).toBeVisible({ timeout: 2000 });

    }
    async emailenviado(){
        await expect(this.page.getByText(L.css.emailEnviado)).toBeVisible();
    }
    async usersfilter(){
       await expect(this.page.getByRole(L.roles.userfilter.role, { name: L.roles.userfilter.name })).toBeVisible();
    }
       

}
