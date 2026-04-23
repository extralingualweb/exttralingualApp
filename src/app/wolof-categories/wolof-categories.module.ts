import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WolofCategoriesPageRoutingModule } from './wolof-categories-routing.module';

import { WolofCategoriesPage } from './wolof-categories.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WolofCategoriesPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [WolofCategoriesPage]
})
export class WolofCategoriesPageModule {}
