import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LingalaCategoriesPage } from './lingala-categories.page';

const routes: Routes = [
  {
    path: '',
    component: LingalaCategoriesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LingalaCategoriesPageRoutingModule {}
