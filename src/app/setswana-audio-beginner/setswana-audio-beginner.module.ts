import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SetswanaAudioBeginnerPageRoutingModule } from './setswana-audio-beginner-routing.module';

import { SetswanaAudioBeginnerPage } from './setswana-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SetswanaAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [SetswanaAudioBeginnerPage]
})
export class SetswanaAudioBeginnerPageModule {}
 