import { expect, Page } from "@playwright/test";
import { adminLocators as L } from "./admin.locators";


export class sendEmailUserPage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async clickUsersSection(){
        await this.page.getByTestId(L.testIds.navAdminUsersBtn).click();
    }
    async clickSendEmailButton(){
        await this.page.getByTestId(L.testIds.userRowButton).getByRole(L.roles.sendEmailButton.role, { name: L.roles.sendEmailButton.name }).click();
    }
   
    async fillAsuntoEmail(Content: string){
        await expect(this.page.getByRole(L.roles.emailSubjectInput.role, { name: L.roles.emailSubjectInput.name })).toBeEnabled({timeout:3000});
        await this.page.getByRole(L.roles.emailSubjectInput.role, { name: L.roles.emailSubjectInput.name }).fill(Content);
    }
    
    async fillBodyEmail(content: string){
        await expect(this.page.getByRole(L.roles.emailBodyInput.role, { name: L.roles.emailBodyInput.name })).toBeEnabled({timeout:3000});
        await this.page.getByRole(L.roles.emailBodyInput.role, { name: L.roles.emailBodyInput.name }).fill(content);
    }

    async clickEnviarButton(){
        await this.page.getByRole(L.roles.enviarEmailBtn.role, { name: L.roles.enviarEmailBtn.name }).click({timeout:3000});
    }
    
    async sendEmailUser(content: string){
        await this.clickUsersSection();
        await this.clickSendEmailButton();
        await this.fillAsuntoEmail(content);
        await this.fillBodyEmail(content);
        await this.clickEnviarButton();
    }

  
}


 
 
 
 