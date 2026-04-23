import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { YorubaAudioBeginnerPageRoutingModule } from './yoruba-audio-beginner-routing.module';

import { YorubaAudioBeginnerPage } from './yoruba-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    YorubaAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [YorubaAudioBeginnerPage]
}) 
export class YorubaAudioBeginnerPageModule {} 
