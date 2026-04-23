import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'splash',
    loadChildren: () => import('./splash/splash.module').then( m => m.SplashPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'track',
    loadChildren: () => import('./track/track.module').then( m => m.TrackPageModule)
  },
  {
    path: 'french',
    loadChildren: () => import('./french/french.module').then( m => m.FrenchPageModule)
  },
  {
    path: 'portuguese',
    loadChildren: () => import('./portuguese/portuguese.module').then( m => m.PortuguesePageModule)
  },
  {
    path: 'fre-categories',
    loadChildren: () => import('./fre-categories/fre-categories.module').then( m => m.FreCategoriesPageModule)
  },
  {
    path: 'por-categories',
    loadChildren: () => import('./por-categories/por-categories.module').then( m => m.PorCategoriesPageModule)
  },
  {
    path: 'french-audio-list',
    loadChildren: () => import('./french-audio-list/french-audio-list.module').then( m => m.FrenchAudioListPageModule)
  },
  {
    path: 'portuguese-audio-list',
    loadChildren: () => import('./portuguese-audio-list/portuguese-audio-list.module').then( m => m.PortugueseAudioListPageModule)
  },
  {
    path: 'por-learn',
    loadChildren: () => import('./por-learn/por-learn.module').then( m => m.PorLearnPageModule)
  },
  {
    path: 'fre-learn',
    loadChildren: () => import('./fre-learn/fre-learn.module').then( m => m.FreLearnPageModule)
  },
  {
    path: 'por-images',
    loadChildren: () => import('./por-images/por-images.module').then( m => m.PorImagesPageModule)
  },
  {
    path: 'fre-images',
    loadChildren: () => import('./fre-images/fre-images.module').then( m => m.FreImagesPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'swa-categories',
    loadChildren: () => import('./swa-categories/swa-categories.module').then( m => m.SwaCategoriesPageModule)
  },
  {
    path: 'swa-learn',
    loadChildren: () => import('./swa-learn/swa-learn.module').then( m => m.SwaLearnPageModule)
  },
  {
    path: 'swa-audio-list',
    loadChildren: () => import('./swa-audio-list/swa-audio-list.module').then( m => m.SwaAudioListPageModule)
  },
  {
    path: 'swa-picture-lessons',
    loadChildren: () => import('./swa-picture-lessons/swa-picture-lessons.module').then( m => m.SwaPictureLessonsPageModule)
  },
  {
    path: 'swa-reading',
    loadChildren: () => import('./swa-reading/swa-reading.module').then( m => m.SwaReadingPageModule)
  },
  {
    path: 'swa-read-beginner',
    loadChildren: () => import('./swa-read-beginner/swa-read-beginner.module').then( m => m.SwaReadBeginnerPageModule)
  },
  {
    path: 'swa-read-intermediate',
    loadChildren: () => import('./swa-read-intermediate/swa-read-intermediate.module').then( m => m.SwaReadIntermediatePageModule)
  },
  {
    path: 'swa-read-advanced',
    loadChildren: () => import('./swa-read-advanced/swa-read-advanced.module').then( m => m.SwaReadAdvancedPageModule)
  },
  {
    path: 'swa-audio-beginner',
    loadChildren: () => import('./swa-audio-beginner/swa-audio-beginner.module').then( m => m.SwaAudioBeginnerPageModule)
  },
  {
    path: 'swa-audio-intermediate',
    loadChildren: () => import('./swa-audio-intermediate/swa-audio-intermediate.module').then( m => m.SwaAudioIntermediatePageModule)
  },
  {
    path: 'swa-audio-advanced',
    loadChildren: () => import('./swa-audio-advanced/swa-audio-advanced.module').then( m => m.SwaAudioAdvancedPageModule)
  },
  {
    path: 'bassa-categories',
    loadChildren: () => import('./bassa-categories/bassa-categories.module').then( m => m.BassaCategoriesPageModule)
  },
  {
    path: 'hausa-categories',
    loadChildren: () => import('./hausa-categories/hausa-categories.module').then( m => m.HausaCategoriesPageModule)
  },
  {
    path: 'hausa-learn',
    loadChildren: () => import('./hausa-learn/hausa-learn.module').then( m => m.HausaLearnPageModule)
  },
  {
    path: 'bassa-learn',
    loadChildren: () => import('./bassa-learn/bassa-learn.module').then( m => m.BassaLearnPageModule)
  },
  {
    path: 'bassa-reading',
    loadChildren: () => import('./bassa-reading/bassa-reading.module').then( m => m.BassaReadingPageModule)
  },
  {
    path: 'bassa-read-beginner',
    loadChildren: () => import('./bassa-read-beginner/bassa-read-beginner.module').then( m => m.BassaReadBeginnerPageModule)
  },
  {
    path: 'bassa-audio',
    loadChildren: () => import('./bassa-audio/bassa-audio.module').then( m => m.BassaAudioPageModule)
  },
  {
    path: 'bassa-audio-beginner',
    loadChildren: () => import('./bassa-audio-beginner/bassa-audio-beginner.module').then( m => m.BassaAudioBeginnerPageModule)
  },
  {
    path: 'hausa-audio-list',
    loadChildren: () => import('./hausa-audio-list/hausa-audio-list.module').then( m => m.HausaAudioListPageModule)
  },
  {
    path: 'hausa-audio-beginner',
    loadChildren: () => import('./hausa-audio-beginner/hausa-audio-beginner.module').then( m => m.HausaAudioBeginnerPageModule)
  },
  {
    path: 'hausa-reading',
    loadChildren: () => import('./hausa-reading/hausa-reading.module').then( m => m.HausaReadingPageModule)
  },
  {
    path: 'hausa-read-beginner',
    loadChildren: () => import('./hausa-read-beginner/hausa-read-beginner.module').then( m => m.HausaReadBeginnerPageModule)
  },
  {
    path: 'duala-categories',
    loadChildren: () => import('./duala-categories/duala-categories.module').then( m => m.DualaCategoriesPageModule)
  },
  {
    path: 'duala-audio-beginner',
    loadChildren: () => import('./duala-audio-beginner/duala-audio-beginner.module').then( m => m.DualaAudioBeginnerPageModule)
  },
  {
    path: 'spanish-audio-beginner',
    loadChildren: () => import('./spanish-audio-beginner/spanish-audio-beginner.module').then( m => m.SpanishAudioBeginnerPageModule)
  },
  {
    path: 'spanish-categories',
    loadChildren: () => import('./spanish-categories/spanish-categories.module').then( m => m.SpanishCategoriesPageModule)
  },
  {
    path: 'wolof-categories',
    loadChildren: () => import('./wolof-categories/wolof-categories.module').then( m => m.WolofCategoriesPageModule)
  },
  {
    path: 'yoruba-categories',
    loadChildren: () => import('./yoruba-categories/yoruba-categories.module').then( m => m.YorubaCategoriesPageModule)
  },
  {
    path: 'yoruba-audio-beginner',
    loadChildren: () => import('./yoruba-audio-beginner/yoruba-audio-beginner.module').then( m => m.YorubaAudioBeginnerPageModule)
  },
  {
    path: 'wolof-audio-beginner',
    loadChildren: () => import('./wolof-audio-beginner/wolof-audio-beginner.module').then( m => m.WolofAudioBeginnerPageModule)
  },
  {
    path: 'bassa-json-beginner',
    loadChildren: () => import('./bassa-json-beginner/bassa-json-beginner.module').then( m => m.BassaJsonBeginnerPageModule)
  },
  {
    path: 'setswana-audio-beginner',
    loadChildren: () => import('./setswana-audio-beginner/setswana-audio-beginner.module').then( m => m.SetswanaAudioBeginnerPageModule)
  },
  {
    path: 'setswana-categories',
    loadChildren: () => import('./setswana-categories/setswana-categories.module').then( m => m.SetswanaCategoriesPageModule)
  },
  {
    path: 'lingala-categories',
    loadChildren: () => import('./lingala-categories/lingala-categories.module').then( m => m.LingalaCategoriesPageModule)
  },
  {
    path: 'lingala-audio-beginner',
    loadChildren: () => import('./lingala-audio-beginner/lingala-audio-beginner.module').then( m => m.LingalaAudioBeginnerPageModule)
  },
  {
    path: 'isizulu-categories',
    loadChildren: () => import('./isizulu-categories/isizulu-categories.module').then( m => m.IsizuluCategoriesPageModule)
  },
  {
    path: 'isizulu-audio-beginner',
    loadChildren: () => import('./isizulu-audio-beginner/isizulu-audio-beginner.module').then( m => m.IsizuluAudioBeginnerPageModule)
  },
  {
    path: 'twi-audio-beginner',
    loadChildren: () => import('./twi-audio-beginner/twi-audio-beginner.module').then( m => m.TwiAudioBeginnerPageModule)
  },
  {
    path: 'twi-categories',
    loadChildren: () => import('./twi-categories/twi-categories.module').then( m => m.TwiCategoriesPageModule)
  },

  
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
