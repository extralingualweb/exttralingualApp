import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-hausa-categories',
  templateUrl: './hausa-categories.page.html',
  styleUrls: ['./hausa-categories.page.css'],
})
export class HausaCategoriesPage implements OnInit {

 constructor(
    private alertCtrl: AlertController,
    private translate: TranslateService
  ) {}

  ngOnInit() {} 

  comingSoon() {
    const title = this.translate.instant('COMING_SOON_TITLE');
    const message = this.translate.instant('COMING_SOON_MESSAGE');
    this.showAlert(title, message);
  }
     
       async showAlert(header: string, message: string) {
       const alert = await this.alertCtrl.create({
         header,
         message,
         buttons: [
           { 
             text: 'OK',
             handler: () => {},
             cssClass: 'alert-ok-btn' // custom button class
           }
         ],
         cssClass: 'custom-alert' // custom alert container class
       });
       await alert.present();
     }

}
