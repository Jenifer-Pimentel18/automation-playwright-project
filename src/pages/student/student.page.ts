import { expect, Page } from "@playwright/test";
import { studentLocators as L} from "./student.locators";

export class studentpage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async nameCurso(){
        await expect(this.page.getByRole(L.roles.headingCurso.role, { name: L.roles.headingCurso.name })).toBeVisible({ timeout: 2000 });
    }
}




