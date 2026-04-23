import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { LoadingController, ToastController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit, OnDestroy {
  email: string = '';
  password: string = '';
  currentLanguage: string = 'en';
  
  // Store translations as variables
  emailPlaceholder: string = '';
  passwordPlaceholder: string = '';
  signInText: string = '';
  forgotPasswordText: string = '';
  noAccountText: string = '';
  signUpText: string = '';
  langShortCode: string = 'EN';

  private langChangeSubscription: Subscription;

  constructor(
    private authService: AuthService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router,
    private translate: TranslateService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('🔧 LoginPage constructor started');
  }

  ngOnInit() {
    console.log('🚀 LoginPage ngOnInit() called');
    
    // Get current language
    const savedLang = localStorage.getItem('appLanguage');
    this.currentLanguage = savedLang || this.translate.currentLang || 'en';
    
    // Initial translation update
    this.updateAllTranslations();
    
    // Subscribe to language changes
    this.langChangeSubscription = this.translate.onLangChange.subscribe((event) => {
      console.log('🌐 Language changed event received:', event.lang);
      this.currentLanguage = event.lang;
      
      // Update translations immediately
      this.updateAllTranslations();
      
      // Force change detection
      this.cdr.detectChanges();
    });
  }
  
  ngOnDestroy() {
    // Clean up subscription
    if (this.langChangeSubscription) {
      this.langChangeSubscription.unsubscribe();
    }
  }
  
  // Update all translations manually
  private updateAllTranslations() {
    console.log('🔄 Updating all translations...');
    
    // Update the language code first
    this.updateLanguageShortCode();
    
    // Get fresh translations directly from the translate service
    this.translate.get(['EMAIL', 'PASSWORD', 'SIGN_IN', 'FORGOT_PASSWORD', 'NO_ACCOUNT', 'SIGN_UP']).subscribe(translations => {
      this.emailPlaceholder = translations['EMAIL'] || 'Email';
      this.passwordPlaceholder = translations['PASSWORD'] || 'Password';
      this.signInText = translations['SIGN_IN'] || 'Sign In';
      this.forgotPasswordText = translations['FORGOT_PASSWORD'] || 'Forgot Password?';
      this.noAccountText = translations['NO_ACCOUNT'] || "Don't have an account?";
      this.signUpText = translations['SIGN_UP'] || 'Sign Up';
      
      console.log('✅ Translations updated:', {
        emailPlaceholder: this.emailPlaceholder,
        signInText: this.signInText,
        langShortCode: this.langShortCode
      });
      
      // Force change detection after getting translations
      this.cdr.detectChanges();
    });
  }
  
  private updateLanguageShortCode() {
    switch(this.currentLanguage) {
      case 'en': 
        this.langShortCode = 'EN';
        break;
      case 'fr': 
        this.langShortCode = 'FR';
        break;
      case 'pt': 
        this.langShortCode = 'PT';
        break;
      default: 
        this.langShortCode = 'EN';
    }
  }

  async changeLanguage() {
    console.log('🌐 Opening language selector...');
    
    // Get fresh translations for the alert
    const header = await this.translate.get('SELECT_LANGUAGE').toPromise();
    const english = await this.translate.get('ENGLISH').toPromise();
    const french = await this.translate.get('FRENCH').toPromise();
    const portuguese = await this.translate.get('PORTUGUESE').toPromise();
    const cancel = await this.translate.get('CANCEL').toPromise();
    const select = await this.translate.get('SELECT').toPromise();

    const alert = await this.alertCtrl.create({
      header,
      inputs: [
        {
          name: 'language',
          type: 'radio',
          label: english,
          value: 'en',
          checked: this.currentLanguage === 'en'
        },
        {
          name: 'language',
          type: 'radio',
          label: french,
          value: 'fr',
          checked: this.currentLanguage === 'fr'
        },
        {
          name: 'language',
          type: 'radio',
          label: portuguese,
          value: 'pt',
          checked: this.currentLanguage === 'pt'
        }
      ],
      buttons: [
        {
          text: cancel,
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: select,
          cssClass: 'alert-ok-btn',
          handler: async (selectedLanguage) => {
            console.log('🎯 Language selected:', selectedLanguage);
            if (selectedLanguage && selectedLanguage !== this.currentLanguage) {
              await this.setAppLanguage(selectedLanguage);
            }
            return true;
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  async setAppLanguage(language: string) {
    console.log('🔄 Changing language to:', language);
    
    try {
      // 1. Update localStorage
      localStorage.setItem('appLanguage', language);
      console.log('💾 Saved to localStorage');
      
      // 2. Update translate service
      await this.translate.use(language).toPromise();
      console.log('✅ Translate service updated');
      
      // 3. Manually update current language
      this.currentLanguage = language;
      
      // 4. Force immediate translation update
      await this.updateAllTranslations();
      
      // 5. Force change detection
      this.cdr.detectChanges();
      
      // 6. Show confirmation toast
      const languageName = await this.translate.get('ENGLISH').toPromise();
      const message = await this.translate.get('LANGUAGE_CHANGED', { language: languageName }).toPromise();
      await this.showToast(message, 'success');
      
      console.log('🎉 Language change complete!');
      
    } catch (error) {
      console.error('❌ Error changing language:', error);
    }
  }

  // Email/Password Login
  async login() {
    if (!this.email || !this.password) {
      const message = await this.translate.get('ENTER_EMAIL_PASSWORD').toPromise();
      this.showToast(message, 'warning'); 
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: await this.translate.get('SIGNING_IN').toPromise(),
      spinner: 'crescent',
      cssClass: 'custom-loader',
    });
    await loading.present();

    try {
      const result = await this.authService.login(this.email, this.password);
      await loading.dismiss();

      if (result.success) {
        const message = await this.translate.get('WELCOME_BACK').toPromise();
        this.showToast(message, 'success'); 
        this.router.navigate(['/home']);
      } else {
        this.showToast(result.error, 'danger');
      }
    } catch (error) {
      await loading.dismiss();
      const message = await this.translate.get('UNEXPECTED_ERROR_TRY_AGAIN').toPromise();
      this.showToast(message, 'danger'); 
    }
  }

  // Forgot Password method
  async forgotPassword() {
    const header = await this.translate.get('RESET_PASSWORD').toPromise();
    const message = await this.translate.get('RESET_PASSWORD_MESSAGE').toPromise();
    const placeholder = await this.translate.get('EMAIL_PLACEHOLDER').toPromise();
    const cancel = await this.translate.get('CANCEL').toPromise();
    const sendReset = await this.translate.get('SEND_RESET_LINK').toPromise();

    const alert = await this.alertCtrl.create({
      header,
      message,
      inputs: [
        {
          name: 'email',
          type: 'email',
          placeholder,
          value: this.email || '',
          attributes: {
            required: true
          }
        }
      ],
      buttons: [
        {
          text: cancel,
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: sendReset,
          cssClass: 'alert-ok-btn',
          handler: async (data) => {
            if (!data.email || !this.isValidEmail(data.email)) {
              const warningMsg = await this.translate.get('ENTER_VALID_EMAIL').toPromise();
              this.showToast(warningMsg, 'warning'); 
              return false;
            }

            const loading = await this.loadingCtrl.create({
              message: await this.translate.get('SENDING_RESET_LINK').toPromise(),
              spinner: 'crescent'
            });
            await loading.present();

            try {
              const result = await this.authService.sendPasswordResetEmail(data.email);
              await loading.dismiss();

              if (result.success) {
                const successHeader = await this.translate.get('EMAIL_SENT').toPromise();
                const successMsg = await this.translate.get('CHECK_EMAIL_RESET_LINK').toPromise();
                
                const successAlert = await this.alertCtrl.create({
                  header: successHeader,
                  message: successMsg,
                  buttons: [
                    {
                      text: 'OK',
                      cssClass: 'alert-ok-btn'
                    }
                  ],
                  cssClass: 'custom-alert'
                });
                await successAlert.present();
              } else {
                this.showToast(result.error, 'danger');
              }
            } catch (error) {
              await loading.dismiss();
              const errorMsg = await this.translate.get('FAILED_SEND_RESET_EMAIL').toPromise();
              this.showToast(errorMsg, 'danger'); 
            }

            return true;
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Toast Notification
  async showToast(message: string, color: string = 'dark') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color,
      position: 'bottom',
      cssClass: 'custom-toast',
    });
    await toast.present();
  }
}