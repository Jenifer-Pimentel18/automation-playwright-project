import { expect, Page } from "@playwright/test";
import { studentLocators as L} from "./student.locators";



export class enrolledCoursePage{
    readonly page: Page;

    constructor(page:Page){
        this.page =page
    }

    async clickAcademy(){
        await this.page.getByRole(L.roles.buttonAcademy.role, { name: L.roles.buttonAcademy.name }).click();
    }
    
    async clickCursos(){
        await this.page.getByRole(L.roles.linkCursos.role, { name: L.roles.linkCursos.name,  exact: true }).click();
    }
    async clickCourseCard(){
        await this.page.getByTestId(L.css.courseCard).click();
    }

    async enrolledCourse(){
        await this.clickAcademy();
        await this.clickCursos();
        await this.clickCourseCard();   
       
    }

}












 