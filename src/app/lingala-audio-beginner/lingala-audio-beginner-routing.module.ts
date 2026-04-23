import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LingalaAudioBeginnerPage } from './lingala-audio-beginner.page';

const routes: Routes = [
  {
    path: '',
    component: LingalaAudioBeginnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LingalaAudioBeginnerPageRoutingModule {}
