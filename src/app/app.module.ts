import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { productcomponent } from './product.component';
import { angularcomponent } from './Angular.component';
import { namecomponent } from './name.component';
import { citycomponent } from './city.component';
import { paracomponent } from './para.component';
import { agecomponent } from './age.component';
import { datecomponent } from './date.component';
import { sumcomponent } from './sum.component';
import { tablecomponent } from './table.component';
import { imgcomponent } from './image.component';

@NgModule({
  declarations: [
    AppComponent,
    productcomponent,
    angularcomponent,
    namecomponent,
    citycomponent,
    paracomponent,
    agecomponent,
    datecomponent,
    sumcomponent,
    tablecomponent,
    imgcomponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
