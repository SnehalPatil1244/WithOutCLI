import { Component } from "@angular/core";

@Component({
    selector : `app-date`,
    template : `<p>Today's Date is {{today}}</p>`
})
export class datecomponent {
    today = new Date()
}