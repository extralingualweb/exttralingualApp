import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IsizuluAudioBeginnerPageRoutingModule } from './isizulu-audio-beginner-routing.module';

import { IsizuluAudioBeginnerPage } from './isizulu-audio-beginner.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IsizuluAudioBeginnerPageRoutingModule,
    TranslateModule.forChild()
  ], 
  declarations: [IsizuluAudioBeginnerPage]
})
export class IsizuluAudioBeginnerPageModule {}
