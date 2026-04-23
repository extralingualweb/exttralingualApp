import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IsizuluCategoriesPageRoutingModule } from './isizulu-categories-routing.module';

import { IsizuluCategoriesPage } from './isizulu-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IsizuluCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [IsizuluCategoriesPage]
})
export class IsizuluCategoriesPageModule {}
 