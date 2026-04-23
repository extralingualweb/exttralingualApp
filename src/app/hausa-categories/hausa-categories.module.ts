import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HausaCategoriesPageRoutingModule } from './hausa-categories-routing.module';

import { HausaCategoriesPage } from './hausa-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HausaCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [HausaCategoriesPage]
})
export class HausaCategoriesPageModule {} 
