import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SwaAudioBeginnerPageRoutingModule } from './swa-audio-beginner-routing.module';

import { SwaAudioBeginnerPage } from './swa-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SwaAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [SwaAudioBeginnerPage]
}) 
export class SwaAudioBeginnerPageModule {}
