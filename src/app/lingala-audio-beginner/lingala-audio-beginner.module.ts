import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LingalaAudioBeginnerPageRoutingModule } from './lingala-audio-beginner-routing.module';

import { LingalaAudioBeginnerPage } from './lingala-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LingalaAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [LingalaAudioBeginnerPage]
})
export class LingalaAudioBeginnerPageModule {} 
