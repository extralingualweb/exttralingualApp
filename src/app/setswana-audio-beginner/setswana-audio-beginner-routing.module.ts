import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SetswanaAudioBeginnerPage } from './setswana-audio-beginner.page';

const routes: Routes = [
  {
    path: '',
    component: SetswanaAudioBeginnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SetswanaAudioBeginnerPageRoutingModule {}
