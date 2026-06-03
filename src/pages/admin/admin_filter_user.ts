
import { expect, Page } from "@playwright/test";
import { adminLocators as L } from "./admin.locators";


export class filterUserPage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async clickUsersSection(){
        await this.page.getByTestId(L.testIds.navAdminUsersBtn).click();
    }
   
   
    async fillsearchInput(Content: string){
        await expect(this.page.getByTestId(L.testIds.usersSearchInput)).toBeEnabled({timeout:3000});
        await this.page.getByTestId(L.testIds.usersSearchInput  ).fill(Content);
    }

    
    async filterUser(content: string){
        await this.clickUsersSection();
        await this.fillsearchInput(content);

  
    }
}
  
  