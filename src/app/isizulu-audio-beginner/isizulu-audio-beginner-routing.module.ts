import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IsizuluAudioBeginnerPage } from './isizulu-audio-beginner.page';

const routes: Routes = [
  {
    path: '',
    component: IsizuluAudioBeginnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IsizuluAudioBeginnerPageRoutingModule {}
