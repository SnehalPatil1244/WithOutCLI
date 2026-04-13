import { Component } from "@angular/core";

@Component({
    selector : `app-name`,
    template : `<h4>My Name Is Snehal</h4>`,
    styles : [`h4 {color : green;}`]
})
export class namecomponent {
    name : string = `snehal`;

}