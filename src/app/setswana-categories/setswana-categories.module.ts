import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SetswanaCategoriesPageRoutingModule } from './setswana-categories-routing.module';

import { SetswanaCategoriesPage } from './setswana-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SetswanaCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [SetswanaCategoriesPage]
})
export class SetswanaCategoriesPageModule {} 

