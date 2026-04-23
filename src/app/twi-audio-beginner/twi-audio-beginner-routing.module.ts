import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TwiAudioBeginnerPage } from './twi-audio-beginner.page';

const routes: Routes = [
  {
    path: '',
    component: TwiAudioBeginnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TwiAudioBeginnerPageRoutingModule {}
