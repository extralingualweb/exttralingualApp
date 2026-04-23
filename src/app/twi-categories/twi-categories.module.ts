import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TwiCategoriesPageRoutingModule } from './twi-categories-routing.module';

import { TwiCategoriesPage } from './twi-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TwiCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [TwiCategoriesPage]
})
export class TwiCategoriesPageModule {} 
