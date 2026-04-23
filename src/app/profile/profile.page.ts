import { Component, OnInit, ChangeDetectorRef  } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { LoadingController, AlertController, ToastController } from '@ionic/angular';
import { User } from 'firebase/auth';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core'; 
import { ProgressService } from '../services/progress.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  user: any = null;
  joinDate: string = '';
  notificationsEnabled: boolean = true;
  appVersion: string = '1.0.0';
  privacyPolicyUrl: SafeResourceUrl;
  
  // User stats - UPDATED to use real data
  userStats = {
    streakDays: 0,
    lessonsCompleted: 0,
    totalPracticeTime: 0,
    level: 'Beginner',
    favoriteLanguage: 'None'
  };

  // Store current language
  currentLanguage: string = 'en';

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private sanitizer: DomSanitizer,
    private translate: TranslateService,
    private progressService: ProgressService,
    private cdRef: ChangeDetectorRef
  ) {
    // Sanitize the external URL
    this.privacyPolicyUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://nokolucky.github.io/extralingual_privacy/privacy.html'
    );
    
    // Initialize language
    const savedLang = localStorage.getItem('appLanguage') || 'en';
    this.currentLanguage = savedLang;
  }

  ngOnInit() {
    this.loadUserProfile();
  }

  ionViewWillEnter() {
    // Refresh profile when page is about to enter
    this.loadUserProfile();
  }

  async loadUserProfile() {
    try {
      const loading = await this.loadingCtrl.create({
        message: this.translate.instant('LOADING_PROFILE'),
        duration: 2000,
        spinner: 'crescent'
      });
      await loading.present();

      // Load user profile from auth service
      this.user = await this.authService.getUserProfile();
      
      // Load real user stats from ProgressService
      await this.loadUserStats();
      
      if (this.user?.metadata.creationTime) {
        const creationDate = new Date(this.user.metadata.creationTime);
        
        // Format date based on selected language
        const options: Intl.DateTimeFormatOptions = {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        };
        
        // Use appropriate locale for date formatting
        let locale = 'en-US';
        if (this.currentLanguage === 'fr') locale = 'fr-FR';
        if (this.currentLanguage === 'pt') locale = 'pt-BR';
        
        this.joinDate = creationDate.toLocaleDateString(locale, options);
      } else {
        this.joinDate = this.translate.instant('RECENTLY');
      }
      
      console.log('👤 User profile loaded:', this.user);
      
      // If user doesn't have a photo, use default
      if (!this.user.photoURL) {
        this.user.photoURL = 'assets/avatar.png';
      }
      
      await loading.dismiss();
    } catch (error) {
      console.error('Error loading profile:', error);
      this.user = this.authService.getCurrentUser();
      // Try to load stats anyway
      await this.loadUserStats();
    }
  }

  // Load real user stats from ProgressService
  async loadUserStats() {
    try {
      const stats = await this.progressService.getUserStats();
      
      this.userStats = {
        streakDays: stats.streakDays,
        lessonsCompleted: stats.lessonsCompleted,
        totalPracticeTime: stats.totalPracticeTime,
        level: this.getLevelFromProgress(stats.lessonsCompleted),
        favoriteLanguage: stats.favoriteLanguage
      };
      
      console.log('📊 User stats loaded:', this.userStats);
    } catch (error) {
      console.error('Error loading user stats:', error);
      // Fallback to mock data
      this.userStats = {
        streakDays: 0,
        lessonsCompleted: 0,
        totalPracticeTime: 0,
        level: this.translate.instant('BEGINNER'),
        favoriteLanguage: this.translate.instant('NONE')
      };
    }
  }

  // Determine level based on lessons completed
  private getLevelFromProgress(lessonsCompleted: number): string {
    if (lessonsCompleted < 10) return this.translate.instant('BEGINNER');
    if (lessonsCompleted < 30) return this.translate.instant('INTERMEDIATE');
    if (lessonsCompleted < 60) return this.translate.instant('ADVANCED'); 
    return this.translate.instant('EXPERT');
  }

  // Get translated favorite language name
  getTranslatedFavoriteLanguage(): string {
    const languageMap: { [key: string]: string } = {
      'Duala': 'DUALA',
      'Bassa': 'BASSA',
      'French': 'FRENCH',
      'Portuguese': 'PORTUGUESE',
      'Hausa': 'HAUSA',
      'IsiZulu': 'ISIZULU',
      'Lingala': 'LINGALA',
      'Setswana': 'SETSWANA',
      'Swahili': 'SWAHILI',
      'Wolof': 'WOLOF',
      'Yoruba': 'YORUBA',
      'Twi': 'TWI',
      'None': 'NONE'
    };

    const langKey = languageMap[this.userStats.favoriteLanguage] || 'NONE';
    return this.translate.instant(langKey);
  }

  async logout() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('LOGOUT'),
      message: this.translate.instant('LOGOUT_CONFIRM'),
      cssClass: 'custom-alert',
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('LOGOUT'),
          cssClass: 'danger-button',
          handler: async () => {
            await this.performLogout();
          }
        }
      ]
    });

    await alert.present();
  }

  private async performLogout() {
    const loading = await this.loadingCtrl.create({
      message: this.translate.instant('LOGOUT') + '...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      await this.authService.logout();
      await loading.dismiss();
      
      // Show success message
      const toast = await this.toastCtrl.create({
        message: this.translate.instant('LOGOUT_SUCCESS'),
        duration: 2000,
        position: 'bottom',
        color: 'success'
      });
      await toast.present();
      
      // Navigate to login
      this.router.navigate(['/login'], { replaceUrl: true });
    } catch (error) {
      await loading.dismiss();
      this.showAlert(this.translate.instant('LOGOUT_FAILED'), this.translate.instant('LOGOUT_ERROR'));
    }
  }

  // Profile Actions
  async editProfile() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('EDIT_PROFILE'),
      inputs: [
        {
          name: 'displayName',
          type: 'text',
          placeholder: this.translate.instant('EDIT_PROFILE'),
          value: this.user?.displayName || ''
        }
      ],
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('SAVE'),
          cssClass: 'alert-ok-btn',
          handler: async (data) => {
            await this.updateProfile(data.displayName);
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  private async updateProfile(displayName: string) {
    const loading = await this.loadingCtrl.create({
      message: this.translate.instant('UPDATING_PROFILE'),
    });
    await loading.present();

    try {
      const result = await this.authService.updateUserProfile(displayName);
      await loading.dismiss();
      
      if (result.success) {
        // Update local user data
        this.user.displayName = displayName;
        
        const toast = await this.toastCtrl.create({
          message: this.translate.instant('PROFILE_UPDATED'),
          duration: 2000,
          color: 'success'
        });
        await toast.present();
      } else {
        this.showAlert(this.translate.instant('UPDATE_FAILED'), result.error);
      }
    } catch (error) {
      await loading.dismiss();
      this.showAlert(this.translate.instant('ERROR'), this.translate.instant('UPDATE_PROFILE_ERROR'));
    }
  }

  async changePassword() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('CHANGE_PASSWORD'),
      inputs: [
        {
          name: 'currentPassword',
          type: 'password',
          placeholder: this.translate.instant('CURRENT_PASSWORD'),
          attributes: {
            minlength: 6,
            required: true
          }
        },
        {
          name: 'newPassword',
          type: 'password',
          placeholder: this.translate.instant('NEW_PASSWORD_PLACEHOLDER'),
          attributes: {
            minlength: 6,
            required: true
          }
        },
        {
          name: 'confirmPassword',
          type: 'password',
          placeholder: this.translate.instant('CONFIRM_NEW_PASSWORD'),
          attributes: {
            minlength: 6,
            required: true
          }
        }
      ],
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('UPDATE_PASSWORD'),
          cssClass: 'alert-ok-btn',
          handler: async (data) => {
            // Validate inputs
            if (!data.currentPassword || !data.newPassword || !data.confirmPassword) {
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('FILL_ALL_FIELDS'));
              return false;
            }

            if (data.newPassword.length < 6) {
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('PASSWORD_MIN_LENGTH'));
              return false;
            }

            if (data.newPassword !== data.confirmPassword) {
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('PASSWORDS_MISMATCH'));
              return false;
            }

            if (data.currentPassword === data.newPassword) {
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('PASSWORD_SAME_AS_CURRENT'));
              return false;
            }

            // Check if user can change password (email/password users only)
            const user = this.authService.getCurrentUser();
            if (!user || !user.email) {
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('NO_USER_LOGGED_IN'));
              return false;
            }

            // Check if user is email/password user (not Google)
            const providerId = user.providerData && user.providerData[0] 
              ? user.providerData[0].providerId 
              : '';
            
            if (providerId !== 'password') {
              this.showAlert(this.translate.instant('NOT_AVAILABLE'), this.translate.instant('PASSWORD_CHANGE_EMAIL_ONLY'));
              return false;
            }

            // Show loading
            const loading = await this.loadingCtrl.create({
              message: this.translate.instant('CHANGING_PASSWORD'),
              spinner: 'crescent'
            });
            await loading.present();

            try {
              // Call AuthService to change password
              const result = await this.authService.updateUserPassword(
                data.currentPassword,
                data.newPassword
              );

              await loading.dismiss();

              if (result.success) {
                await this.showSuccessToast(this.translate.instant('PASSWORD_CHANGED_SUCCESS'));
              } else {
                this.showAlert(this.translate.instant('PASSWORD_CHANGE_FAILED'), result.error);
              }
            } catch (error) {
              await loading.dismiss();
              this.showAlert(this.translate.instant('ERROR'), this.translate.instant('UNEXPECTED_ERROR'));
            }

            return true;
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  // Add this helper method for success toast
  private async showSuccessToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      position: 'bottom',
      color: 'success',
      buttons: [
        {
          side: 'end',
          icon: 'checkmark-circle',
          role: 'cancel'
        }
      ]
    });
    await toast.present();
  }

  toggleNotifications() {
    this.notificationsEnabled = !this.notificationsEnabled;
    const message = this.translate.instant('NOTIFICATIONS') + ' ' + 
                    (this.notificationsEnabled ? this.translate.instant('ENABLED') : this.translate.instant('DISABLED'));
    this.showToast(message);
  }

  async changeLanguage() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('SELECT_LANGUAGE'),
      inputs: [
        {
          name: 'language',
          type: 'radio',
          label: this.translate.instant('ENGLISH'),
          value: 'en',
          checked: this.currentLanguage === 'en'
        },
        {
          name: 'language',
          type: 'radio',
          label: this.translate.instant('FRENCH'),
          value: 'fr',
          checked: this.currentLanguage === 'fr'
        },
        {
          name: 'language',
          type: 'radio',
          label: this.translate.instant('PORTUGUESE'),
          value: 'pt',
          checked: this.currentLanguage === 'pt'
        }
      ],
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('SELECT'),
          cssClass: 'alert-ok-btn',
          handler: async (data) => {
            if (data) {
              await this.setAppLanguage(data);
            }
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  async setAppLanguage(language: string) {
    // Save to localStorage
    localStorage.setItem('appLanguage', language);
    
    // Update current language
    this.currentLanguage = language;
    
    // Change translate service language
    this.translate.use(language).subscribe(() => {
      // This callback runs when translation files are loaded
      
      // Update date format if user profile is loaded
      if (this.user?.metadata.creationTime) {
        const creationDate = new Date(this.user.metadata.creationTime);
        const options: Intl.DateTimeFormatOptions = {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        };
        
        let locale = 'en-US';
        if (language === 'fr') locale = 'fr-FR';
        if (language === 'pt') locale = 'pt-BR';
        
        this.joinDate = creationDate.toLocaleDateString(locale, options);
      }
      
      // Force Angular to detect changes
      this.cdRef.detectChanges();
      
      // Show confirmation
      const languageName = this.getLanguageName(language);
      const message = this.translate.instant('LANGUAGE_CHANGED', { language: languageName });
      this.showToast(message);
    });
  }

  getLanguageName(langCode: string): string {
    switch(langCode) {
      case 'en': return this.translate.instant('ENGLISH');
      case 'fr': return this.translate.instant('FRENCH');
      case 'pt': return this.translate.instant('PORTUGUESE');
      default: return langCode;
    }
  }

  getCurrentLanguageName(): string {
    return this.getLanguageName(this.currentLanguage);
  }

  async contactSupport() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('CONTACT_SUPPORT'),
      message: `
        <div style="text-align: center; padding: 10px 0;">
          <p style="margin-bottom: 16px; font-size: 16px; color: var(--ion-color-medium);">
            ${this.translate.instant('CONTACT_MESSAGE')}
          </p>
          <div style="background: var(--ion-color-light); border-radius: 8px; padding: 12px; margin: 16px 0;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: var(--ion-color-dark);">
              ${this.translate.instant('EMAIL_US_AT')}
            </p>
            <p style="margin: 0; font-size: 18px; color: var(--ion-color-primary); font-weight: bold;">
              info@extralingual.com
            </p>
          </div>
          <p style="font-size: 14px; color: var(--ion-color-medium); margin-top: 16px;">
            ${this.translate.instant('RESPONSE_TIME')}
          </p>
        </div>
      `,
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('SEND_EMAIL'),
          cssClass: 'alert-ok-btn',
          handler: () => {
            window.open('mailto:info@extralingual.com', '_system');
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }

  async viewPrivacyPolicy() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('PRIVACY_POLICY'),
      message: this.translate.instant('OPENING_IN_BROWSER'),
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.translate.instant('OPEN'),
          cssClass: 'alert-ok-btn',
          handler: () => {
            window.open('https://nokolucky.github.io/extralingual_privacy/privacy.html', '_blank');
          }
        }
      ],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  async viewTerms() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('TERMS'),
      message: this.translate.instant('TERMS_COMING_SOON'),
      buttons: [
        {
          text: 'OK',
          cssClass: 'alert-ok-btn',
          handler: () => {}
        }
      ],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  async shareApp() {
    // Implement app sharing
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ExtraLingual',
          text: this.translate.instant('SHARE_APP_TEXT'),
          url: 'https://extralingual.com'
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      this.showAlert(this.translate.instant('SHARE_APP'), 'https://extralingual.com');
    }
  }

  async rateApp() {
    // Implement app rating
    this.showAlert(this.translate.instant('RATE_APP'), this.translate.instant('RATE_APP_MESSAGE'));
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: [
        {
          text: 'OK',
          handler: () => {},
          cssClass: 'alert-ok-btn'
        }
      ],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  private async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'purple',
      cssClass: 'toast-purple'
    });
    await toast.present();
  }

  private async copyToClipboard(text: string) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        // Use the Clipboard API when available
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  }
}