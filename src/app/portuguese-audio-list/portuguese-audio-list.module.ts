import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PortugueseAudioListPageRoutingModule } from './portuguese-audio-list-routing.module';

import { PortugueseAudioListPage } from './portuguese-audio-list.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PortugueseAudioListPageRoutingModule,
    TranslateModule.forChild()
  ],
  declarations: [PortugueseAudioListPage]
})
export class PortugueseAudioListPageModule {} 
