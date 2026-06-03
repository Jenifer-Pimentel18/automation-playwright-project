import { expect, Page } from "@playwright/test";
import { adminLocators as L } from "./admin.locators";


export class newBlogPage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async clickBlogSection(){
        await this.page.getByTestId(L.testIds.navAdminBlogBtn).click();
    }
    async clickNewPost(){
        await this.page.getByRole(L.roles.nuevoPostLink.role, { name: L.roles.nuevoPostLink.name }).click();
    }
   
    async fillBlogTitle(postTitle: string){
        await expect(this.page.getByRole(L.roles.postTitleInput.role, { name: L.roles.postTitleInput.name })).toBeEnabled({timeout:3000});
        await this.page.getByRole(L.roles.postTitleInput.role, { name: L.roles.postTitleInput.name }).fill(postTitle);
    }
    
    async fillParagraph(Body: string){
       await this.page.getByRole(L.roles.genericTextbox.role, ).nth(2).fill(Body);
    }

    async clicksaveDraft(){
        await this.page.getByRole(L.roles.saveDraftBtn.role, { name: L.roles.saveDraftBtn.name }).click();
    }
    
    async newBlog(postTitle: string, Body: string){
        await this.clickBlogSection();
        await this.clickNewPost();
        await this.fillBlogTitle(postTitle);
        await this.fillParagraph(Body);
        await this.clicksaveDraft();
    }

  
}

  
 
  
 
  

