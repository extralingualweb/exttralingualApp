import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { LoadingController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core'; // Add this

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(
    private authService: AuthService,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private router: Router,
    private translate: TranslateService // Add this
  ) { }

  ngOnInit() {
    console.log('🔐 RegisterPage initialized');
  }

  async register() {
    if (!this.email || !this.password || !this.confirmPassword) {
      this.showAlert(
        this.translate.instant('ERROR'), 
        this.translate.instant('FILL_ALL_FIELDS')
      );
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.showAlert(
        this.translate.instant('ERROR'), 
        this.translate.instant('PASSWORDS_DO_NOT_MATCH')
      );
      return;
    }

    if (this.password.length < 6) {
      this.showAlert(
        this.translate.instant('ERROR'), 
        this.translate.instant('PASSWORD_MIN_6_CHARACTERS')
      );
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: this.translate.instant('CREATING_ACCOUNT'),
    });
    await loading.present();

    try {
      const result = await this.authService.register(this.email, this.password);
      await loading.dismiss();

      if (result.success) {
        this.showAlert(
          this.translate.instant('SUCCESS'), 
          this.translate.instant('ACCOUNT_CREATED_SUCCESS')
        );
        this.router.navigate(['/home']);
      } else {
        this.showAlert(
          this.translate.instant('REGISTRATION_FAILED'), 
          result.error
        );
      }
    } catch (error) {
      await loading.dismiss();
      this.showAlert(
        this.translate.instant('REGISTRATION_FAILED'), 
        this.translate.instant('UNEXPECTED_ERROR_REGISTRATION')
      );
    }
  }

  async registerWithGoogle() {
    const loading = await this.loadingCtrl.create({
      message: this.translate.instant('SIGNING_UP_GOOGLE'),
    });
    await loading.present();

    try {
      const result = await this.authService.loginWithGoogle();
      await loading.dismiss();

      if (result.success) {
        this.router.navigate(['/home']);
      } else {
        this.showAlert(
          this.translate.instant('GOOGLE_SIGNUP_FAILED'), 
          result.error
        );
      }
    } catch (error) {
      await loading.dismiss();
      this.showAlert(
        this.translate.instant('GOOGLE_SIGNUP_FAILED'), 
        this.translate.instant('UNEXPECTED_ERROR_REGISTRATION')
      );
    }
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: [this.translate.instant('OK')]
    });
    await alert.present();
  }
}