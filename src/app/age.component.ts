import { Component } from "@angular/core";

@Component({
    selector : `app-age`,
    template : `<h4>Age : {{age}}</h4>`,
    styles : [`h4{color : violet;}`]
})
export class agecomponent {
    age : string = '25'
}