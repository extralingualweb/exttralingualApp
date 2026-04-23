import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.extralingual.extralingual',  // com.extralingual.extralingual 
  appName: 'Extralingual',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    iosScheme: 'extralingual'  // Important for iOS URL handling
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: "#920F6C",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,  
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#920F6C",
      splashFullScreen: true,
      splashImmersive: true,
      layoutName: "launch_screen",
      useDialog: false,
    },
    FirebaseAuthentication: {
      skipNativeAuth: false,
      providers: ["google.com"]  
    }
  }
};

export default config;