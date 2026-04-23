import { Injectable } from '@angular/core';
import { ref, get, set, push, onValue } from 'firebase/database';
import { db } from '../firebase.config';
import { AuthService } from './auth.service';
import { Observable, of } from 'rxjs';

export interface UserProgress {
  userId: string;
  totalLessonsCompleted: number;
  totalPracticeTime: number; // in minutes
  streakDays: number;
  lastActivityDate: string; // ISO string YYYY-MM-DD
  languageProgress: {
    [language: string]: {
      lessonsCompleted: number;
      practiceTime: number;
      lastCompletedLesson: string;
      categories: {
        [category: string]: {
          completed: number;
          total: number;
          lastCompleted: string;
        }
      }
    }
  };
}

export interface LessonCompletion {
  userId: string;
  language: string;
  category: string;
  lessonId: string;
  itemId: string;
  completedAt: string;
  type: 'audio' | 'vocabulary' | 'quiz' | 'translation';
  timeSpent: number; // in seconds
  id?: string; // Optional Firebase key - ADDED THIS
}

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private readonly PROGRESS_PATH = 'userProgress';
  private readonly COMPLETIONS_PATH = 'lessonCompletions';

  constructor(
    private authService: AuthService
  ) {}

  // Get or create user progress
  async getUserProgress(): Promise<UserProgress> {
    const user = this.authService.getCurrentUser();
    if (!user) {
      throw new Error('User not logged in');
    }

    const progressRef = ref(db, `${this.PROGRESS_PATH}/${user.uid}`);
    
    try {
      const snapshot = await get(progressRef);
      
      if (snapshot.exists()) {
        return snapshot.val() as UserProgress;
      } else {
        // Create new progress record
        const newProgress: UserProgress = {
          userId: user.uid,
          totalLessonsCompleted: 0,
          totalPracticeTime: 0,
          streakDays: 0,
          lastActivityDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD
          languageProgress: {}
        };
        
        await set(progressRef, newProgress);
        return newProgress;
      }
    } catch (error) {
      console.error('Error getting user progress:', error);
      throw error;
    }
  }

  // Observable version for real-time updates
  getUserProgressObservable(): Observable<UserProgress | null> {
    const user = this.authService.getCurrentUser();
    if (!user) {
      return of(null);
    }

    return new Observable<UserProgress | null>(observer => {
      const progressRef = ref(db, `${this.PROGRESS_PATH}/${user.uid}`);
      
      const unsubscribe = onValue(progressRef, (snapshot) => {
        if (snapshot.exists()) {
          observer.next(snapshot.val() as UserProgress);
        } else {
          observer.next(null);
        }
      }, (error) => {
        observer.error(error);
      });

      return () => unsubscribe();
    });
  }

  // Update streak based on last activity
  private async updateStreak(progress: UserProgress): Promise<UserProgress> {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (progress.lastActivityDate === today) {
      // Already updated today
      return progress;
    } else if (progress.lastActivityDate === yesterdayStr) {
      // Consecutive day - increment streak
      progress.streakDays += 1;
    } else {
      // Broken streak - reset to 1
      progress.streakDays = 1;
    }

    progress.lastActivityDate = today;
    return progress;
  }

// Mark a lesson as completed
async markLessonCompleted(
  language: string, 
  category: string, 
  lessonId: string, 
  itemId: string,
  type: 'audio' | 'vocabulary' | 'quiz' | 'translation' = 'audio',
  timeSpent: number = 0
): Promise<void> {
  const user = this.authService.getCurrentUser();
  if (!user) {
    throw new Error('User not logged in');
  }

  try {
    // 1. Update progress
    const progress = await this.getUserProgress();
    const updatedProgress = await this.updateStreak(progress);
    
    // Initialize languageProgress if it's undefined
    if (!updatedProgress.languageProgress) {
      updatedProgress.languageProgress = {};
    }
    
    // Initialize language progress if not exists
    if (!updatedProgress.languageProgress[language]) {
      updatedProgress.languageProgress[language] = {
        lessonsCompleted: 0,
        practiceTime: 0,
        lastCompletedLesson: new Date().toISOString(),
        categories: {}
      };
    }

    // Initialize category progress if not exists
    if (!updatedProgress.languageProgress[language].categories) {
      updatedProgress.languageProgress[language].categories = {};
    }
    
    if (!updatedProgress.languageProgress[language].categories[category]) {
      updatedProgress.languageProgress[language].categories[category] = {
        completed: 0,
        total: 0,
        lastCompleted: new Date().toISOString()
      };
    }

    // Update counts
    updatedProgress.totalLessonsCompleted = (updatedProgress.totalLessonsCompleted || 0) + 1;
    updatedProgress.totalPracticeTime = (updatedProgress.totalPracticeTime || 0) + Math.floor(timeSpent / 60); // Convert seconds to minutes
    
    updatedProgress.languageProgress[language].lessonsCompleted = (updatedProgress.languageProgress[language].lessonsCompleted || 0) + 1;
    updatedProgress.languageProgress[language].practiceTime = (updatedProgress.languageProgress[language].practiceTime || 0) + Math.floor(timeSpent / 60);
    updatedProgress.languageProgress[language].lastCompletedLesson = new Date().toISOString();
    
    updatedProgress.languageProgress[language].categories[category].completed = (updatedProgress.languageProgress[language].categories[category].completed || 0) + 1;
    updatedProgress.languageProgress[language].categories[category].lastCompleted = new Date().toISOString();

    // Save progress
    const progressRef = ref(db, `${this.PROGRESS_PATH}/${user.uid}`);
    await set(progressRef, updatedProgress);

    // 2. Record completion for analytics
    const completion: LessonCompletion = {
      userId: user.uid,
      language,
      category,
      lessonId,
      itemId,
      completedAt: new Date().toISOString(),
      type,
      timeSpent
    };

    const completionRef = ref(db, this.COMPLETIONS_PATH);
    const newCompletionRef = push(completionRef);
    await set(newCompletionRef, completion);

    console.log(`✅ Lesson marked as completed: ${language} - ${category} - ${lessonId}`);
  } catch (error) {
    console.error('Error marking lesson as completed:', error);
    throw error;
  }
}

  // Get language-specific progress
  async getLanguageProgress(language: string): Promise<any> {
    try {
      const progress = await this.getUserProgress();
      return progress.languageProgress[language] || {
        lessonsCompleted: 0,
        practiceTime: 0,
        lastCompletedLesson: null,
        categories: {}
      };
    } catch (error) {
      console.error('Error getting language progress:', error);
      return {
        lessonsCompleted: 0,
        practiceTime: 0,
        lastCompletedLesson: null,
        categories: {}
      };
    }
  }

  // Get category completion percentage
  async getCategoryCompletion(language: string, category: string, totalItems: number): Promise<number> {
    try {
      const langProgress = await this.getLanguageProgress(language);
      
      if (!langProgress.categories || !langProgress.categories[category]) {
        return 0;
      }

      const completed = langProgress.categories[category].completed || 0;
      return totalItems > 0 ? Math.min(Math.round((completed / totalItems) * 100), 100) : 0;
    } catch (error) {
      console.error('Error getting category completion:', error);
      return 0;
    }
  }

  // Get user stats for profile page
  async getUserStats(): Promise<{
    streakDays: number;
    lessonsCompleted: number;
    totalPracticeTime: number;
    favoriteLanguage: string;
  }> {
    try {
      const progress = await this.getUserProgress();
      
      // Find favorite language (most lessons completed)
      let favoriteLanguage = this.authService.getCurrentUser()?.displayName || 'None';
      let maxLessons = 0;
      
      if (progress.languageProgress) {
        Object.entries(progress.languageProgress).forEach(([language, data]: [string, any]) => {
          if (data.lessonsCompleted > maxLessons) {
            maxLessons = data.lessonsCompleted;
            favoriteLanguage = language;
          }
        });
      }

      return {
        streakDays: progress.streakDays || 0,
        lessonsCompleted: progress.totalLessonsCompleted || 0,
        totalPracticeTime: progress.totalPracticeTime || 0,
        favoriteLanguage
      };
    } catch (error) {
      console.error('Error getting user stats:', error);
      return {
        streakDays: 0,
        lessonsCompleted: 0,
        totalPracticeTime: 0,
        favoriteLanguage: 'None'
      };
    }
  }

  // Get user's lesson completions (for history)
  async getUserCompletions(limit: number = 20): Promise<LessonCompletion[]> {
    const user = this.authService.getCurrentUser();
    if (!user) {
      return [];
    }

    try {
      const completionsRef = ref(db, this.COMPLETIONS_PATH);
      
      const snapshot = await get(completionsRef);
      if (!snapshot.exists()) {
        return [];
      }

      const allCompletions: LessonCompletion[] = [];
      snapshot.forEach((childSnapshot) => {
        const completion = childSnapshot.val() as LessonCompletion;
        if (completion.userId === user.uid) {
          // Add the Firebase key as id
          allCompletions.push({
            ...completion,
            id: childSnapshot.key || '' // This is now allowed since id is optional in the interface
          });
        }
      });

      // Sort by date (newest first)
      allCompletions.sort((a, b) => 
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );

      return allCompletions.slice(0, limit);
    } catch (error) {
      console.error('Error getting user completions:', error);
      return [];
    }
  }

  // Reset user progress (for testing or account reset)
  async resetProgress(): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (!user) {
      throw new Error('User not logged in');
    }

    try {
      const newProgress: UserProgress = {
        userId: user.uid,
        totalLessonsCompleted: 0,
        totalPracticeTime: 0,
        streakDays: 0,
        lastActivityDate: new Date().toISOString().split('T')[0],
        languageProgress: {}
      };

      const progressRef = ref(db, `${this.PROGRESS_PATH}/${user.uid}`);
      await set(progressRef, newProgress);
      
      console.log('✅ Progress reset successfully');
    } catch (error) {
      console.error('Error resetting progress:', error);
      throw error;
    }
  }
}