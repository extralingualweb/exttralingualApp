import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TwiAudioBeginnerPageRoutingModule } from './twi-audio-beginner-routing.module';

import { TwiAudioBeginnerPage } from './twi-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TwiAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [TwiAudioBeginnerPage]
})
export class TwiAudioBeginnerPageModule {} 
