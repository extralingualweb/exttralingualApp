import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LingalaCategoriesPageRoutingModule } from './lingala-categories-routing.module';

import { LingalaCategoriesPage } from './lingala-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LingalaCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [LingalaCategoriesPage]
})
export class LingalaCategoriesPageModule {} 
