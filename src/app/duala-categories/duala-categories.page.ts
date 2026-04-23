import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-duala-categories',
  templateUrl: './duala-categories.page.html',
  styleUrls: ['./duala-categories.page.css'],
})
export class DualaCategoriesPage implements OnInit {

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
          text: this.translate.instant('OK'),
          handler: () => {},
          cssClass: 'alert-ok-btn'
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }
}
