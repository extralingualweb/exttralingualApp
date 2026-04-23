import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BassaJsonBeginnerPageRoutingModule } from './bassa-json-beginner-routing.module';

import { BassaJsonBeginnerPage } from './bassa-json-beginner.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BassaJsonBeginnerPageRoutingModule
  ],
  declarations: [BassaJsonBeginnerPage]
})
export class BassaJsonBeginnerPageModule {}
