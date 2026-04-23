import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private router: Router,
    private translate: TranslateService
  ) {
    this.initializeApp();
  }

  initializeApp() {
    // 1. FIRST: Initialize translation BEFORE anything else
    console.log('🌐 Initializing translation...');
    
    // Set default language
    this.translate.setDefaultLang('en');
    
    // Check if user has saved language preference
    const savedLang = localStorage.getItem('appLanguage');
    console.log('📝 Saved language from localStorage:', savedLang);
    
    if (savedLang && ['en', 'fr', 'pt'].includes(savedLang)) {
      this.translate.use(savedLang);
      console.log('✅ Using saved language:', savedLang);
    } else {
      this.translate.use('en');
      localStorage.setItem('appLanguage', 'en');
      console.log('✅ Using default language: en');
    }
    
    // 2. THEN: Wait for platform to be ready
    this.platform.ready().then(() => {
      console.log('📱 Platform ready');
      
      // Hide the native splash screen
      this.splashScreen.hide();
      
      // Add a small delay to ensure translation is loaded
      setTimeout(() => {
        console.log('🔄 Navigating to login...');
        this.router.navigateByUrl('/login', { replaceUrl: true })
          .then(() => console.log('✅ Navigated to /login'))
          .catch(err => console.error('❌ Navigation error', err));
      }, 100);
    });
  }
}