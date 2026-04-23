import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TwiCategoriesPage } from './twi-categories.page';

const routes: Routes = [
  {
    path: '',
    component: TwiCategoriesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TwiCategoriesPageRoutingModule {}
