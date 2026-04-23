import { Component, OnInit, OnDestroy } from '@angular/core';
//import { LanguageService, Course, Phrase } from '../services/language.service';
import { Howl } from 'howler';

@Component({
  selector: 'app-bassa-json-beginner',
  templateUrl: './bassa-json-beginner.page.html',
  styleUrls: ['./bassa-json-beginner.page.css'],
})
 export class BassaJsonBeginnerPage  {
//   // Data
//   courses: Course[] = [];
//   selectedCourse: any = null;
//   filteredPhrases: Phrase[] = [];
  
//   // UI State
//   isLoading = true;
//   error: string = '';
//   viewMode: 'courses' | 'phrases' | 'categories' = 'courses';
//   selectedCategory = 'all';
  
//   // Audio
//   currentPhrase: Phrase | null = null;
//   audioPlayer: Howl | null = null;
//   isAudioPlaying = false;
  
//   // Learning Progress
//   learnedPhrases: Set<string> = new Set();
  
//   constructor(private languageService: LanguageService) {}
  
//   ngOnInit() {
//     this.loadCourses();
//     this.loadProgress();
//   }
  
//   ngOnDestroy() {
//     this.stopAudio();
//   }
  
//   // Data Loading
//   async loadCourses() {
//     try {
//       this.isLoading = true;
//       this.error = '';
      
//       this.languageService.getJSONCourses('Bassa').subscribe({
//         next: (courses) => {
//           this.courses = courses;
//           this.isLoading = false;
//         },
//         error: (err) => {
//           this.error = 'Failed to load courses. Please try again.';
//           this.isLoading = false;
//           console.error('Error loading courses:', err);
//         }
//       });
//     } catch (err) {
//       this.error = 'An unexpected error occurred.';
//       this.isLoading = false;
//     }
//   }
  
//   // Course Selection
//   selectCourse(course: Course) {
//     this.languageService.getCourseData('Bassa', this.sanitizeCourseName(course.name)).subscribe({
//       next: (courseData) => {
//         this.selectedCourse = courseData;
//         this.filteredPhrases = courseData.phrases;
//         this.viewMode = 'phrases';
//         this.selectedCategory = 'all';
//       },
//       error: (err) => {
//         this.error = 'Failed to load course details.';
//         console.error('Error loading course data:', err);
//       }
//     });
//   }

//   cleanCourseName(courseName: string): string {
//     if (courseName.startsWith('Bassa - ')) {
//       return courseName.replace('Bassa - ', '');
//     }
    
//     if (courseName.startsWith('Bassa-')) {
//       return courseName.replace('Bassa-', '');
//     }

//     // Remove " - Category" suffix for category views
//     if (courseName.endsWith(' - Category')) {
//       return courseName.replace(' - Category', '');
//     }
    
//     return courseName.trim();
//   }
  
//   backToCourses() {
//     this.selectedCourse = null;
//     this.viewMode = 'courses';
//     this.stopAudio();
//   }
  
//   toggleViewMode() {
//     if (this.viewMode === 'courses') {
//       this.viewMode = 'categories';
//     } else {
//       this.viewMode = 'courses';
//     }
//   }
  
//   // Category Filtering
//   filterByCategory(event: any) {
//     this.selectedCategory = event.detail.value;
    
//     if (this.selectedCategory === 'all') {
//       this.filteredPhrases = this.selectedCourse.phrases;
//     } else {
//       this.filteredPhrases = this.selectedCourse.phrases.filter(
//         (phrase: Phrase) => phrase.category === this.selectedCategory
//       );
//     }
//   }
  
//   // Audio Properties - SIMPLIFIED
// currentPlayingPhrase: Phrase | null = null;

// // Audio Functions - SIMPLIFIED (Duolingo Style)
// async playAudio(phrase: Phrase) {
//   // If clicking the same phrase that's currently playing, stop it
//   if (this.isPlaying(phrase)) {
//     this.stopAudio();
//     return;
//   }
  
//   // Stop any currently playing audio
//   this.stopAudio();
  
//   this.currentPlayingPhrase = phrase;
  
//   try {
//     // const audioUrl = phrase.audio_url || 'assets/good_morning.wav';
//     const audioUrl = 'assets/mp3/good_morning.wav';
    
//     this.audioPlayer = new Howl({
//       src: [audioUrl],
//       html5: true,
//       onplay: () => {
//         console.log('Playing:', phrase.english);
//         // You could add visual feedback here if needed
//       },
//       onend: () => {
//         console.log('Finished:', phrase.english);
//         this.currentPlayingPhrase = null;
//         this.audioPlayer = null;
//       },
//       onloaderror: (id, error) => {
//         console.error('Error loading audio:', phrase.english, error);
//         this.currentPlayingPhrase = null;
//         this.audioPlayer = null;
//         this.showAudioError();
//       },
//       onplayerror: (id, error) => {
//         console.error('Error playing audio:', phrase.english, error);
//         this.currentPlayingPhrase = null;
//         this.audioPlayer = null;
//         this.showAudioError();
//       }
//     });
    
//     this.audioPlayer.play();
//   } catch (err) {
//     console.error('Error setting up audio player:', err);
//     this.currentPlayingPhrase = null;
//     this.audioPlayer = null;
//     this.showAudioError();
//   }
// }

// stopAudio() {
//   if (this.audioPlayer) {
//     this.audioPlayer.stop();
//     this.audioPlayer = null;
//   }
//   this.currentPlayingPhrase = null;
// }

// isPlaying(phrase: Phrase): boolean {
//   return this.currentPlayingPhrase === phrase;
// }

// private showAudioError() {
//   // Optional: Show a subtle toast or visual feedback
//   console.warn('Audio not available');
//   // You could add: this.presentToast('Audio not available');
// }
    
  
  
//   // Learning Progress
//   toggleLearned(phrase: Phrase) {
//     const phraseKey = this.getPhraseKey(phrase);
    
//     if (this.learnedPhrases.has(phraseKey)) {
//       this.learnedPhrases.delete(phraseKey);
//     } else {
//       this.learnedPhrases.add(phraseKey);
//     }
    
//     this.saveProgress();
//   }
  
//   isPhraseLearned(phrase: Phrase): boolean {
//     return this.learnedPhrases.has(this.getPhraseKey(phrase));
//   }
  
//   getCourseProgress(course: Course): number {
//     // Simplified progress calculation
//     const total = course.total_phrases;
//     const learned = Math.floor(total * 0.3); // Placeholder - 
//     return Math.round((learned / total) * 100);
//   }
  
//   // Categories View
//   get allCategories(): string[] {
//     const categories = new Set<string>();
//     this.courses.forEach(course => {
//       course.categories.forEach(category => categories.add(category));
//     });
//     return Array.from(categories);
//   }
  
//   getCategoryIcon(category: string): string {
//     const icons: { [key: string]: string } = {
//       'Greetings': 'chatbubble-ellipses-outline',
//       'Questions': 'help-circle-outline',
//       'Vocabulary': 'book-outline',
//       'Conversation': 'people-outline',
//       'Requests': 'hand-left-outline',
//       'Apologies': 'heart-outline',
//       'Introduction': 'person-add-outline',
//       'Expressions': 'flash-outline',
//       'Help': 'medkit-outline'
//     };
//     return icons[category] || 'bookmark-outline';
//   }
  
//   getCategoryPhraseCount(category: string): number {
//     return this.courses.reduce((count, course) => {
//       return count + (course.categories.includes(category) ? course.total_phrases : 0);
//     }, 0);
//   }
  
//   // Categories View - UPDATED
//   startCategoryPractice(category: string) {
//     // Collect all phrases from all courses that belong to this category
//     const categoryPhrases: Phrase[] = [];
    
//     this.courses.forEach(course => {
//       // Get course data to access the actual phrases
//       this.languageService.getCourseData('Bassa', this.sanitizeCourseName(course.name)).subscribe({
//         next: (courseData) => {
//           // Filter phrases by category
//           const phrasesInCategory = courseData.phrases.filter(
//             (phrase: Phrase) => phrase.category === category
//           );
          
//           // Add to our collection
//           categoryPhrases.push(...phrasesInCategory);
//         },
//         error: (err) => {
//           console.error('Error loading course data for category:', err);
//         },
//         complete: () => {
//           // Once all courses are processed, create a virtual course for the category
//           if (categoryPhrases.length > 0) {
//             this.selectedCourse = {
//               metadata: {
//                 name: `${category} - Category`,
//                 description: `Phrases from ${category} category`
//               },
//               phrases: categoryPhrases,
//               categories: [category]
//             };
            
//             this.filteredPhrases = categoryPhrases;
//             this.viewMode = 'phrases';
//           }
//         }
//       });
//     });
//   }

//   getCategoryProgress(category: string): number {
//     return 0; // Always return 0 since no tracking
//   }
  
//   // Utility Functions
//   private sanitizeCourseName(name: string): string {
//     return name.replace(/[.#$\/\[\]]/g, '_').replace(/\s+/g, '_');
//   }
  
//   private getPhraseKey(phrase: Phrase): string {
//     return `${phrase.english}-${phrase.translation}`;
//   }
  
//   private loadProgress() {
//     const saved = localStorage.getItem('bassa-learned-phrases');
//     if (saved) {
//       this.learnedPhrases = new Set(JSON.parse(saved));
//     }
//   }
  
//   private saveProgress() {
//     localStorage.setItem('bassa-learned-phrases', JSON.stringify(Array.from(this.learnedPhrases)));
//   }
  
//   // Getters for template
//   get totalPhrases(): number {
//     return this.courses.reduce((total, course) => total + course.total_phrases, 0);
//   }
  
//   get completedPhrases(): number {
//     return this.learnedPhrases.size;
//   }
  
//   isCourseNew(course: Course): boolean {
//     return this.getCourseProgress(course) === 0;
//   }
 }
