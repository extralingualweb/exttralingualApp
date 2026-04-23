import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IsizuluCategoriesPage } from './isizulu-categories.page';

const routes: Routes = [
  {
    path: '',
    component: IsizuluCategoriesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IsizuluCategoriesPageRoutingModule {}
