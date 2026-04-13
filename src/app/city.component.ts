import { Component } from "@angular/core";


@Component({
    selector : 'app-city',
    template : `<h3>I Live In Pune</h3>`,
    styles : [`h3 {color : orange}`]
})
export class citycomponent {
    city : string = `pune`

}