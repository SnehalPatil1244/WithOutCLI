import { Component } from "@angular/core";


@Component({
    selector : `app-angular`,
    template : `<h3>Hello Angular</h3>`,
    styles : [`h3 {color : pink;}`]
})

export class angularcomponent {
    name : string = "Angular";
}