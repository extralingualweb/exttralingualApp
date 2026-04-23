import { Injectable } from '@angular/core';
import { ref, get } from 'firebase/database';
import { Observable, from, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { db } from '../firebase.config';
import { ProgressService } from './progress.service';

export interface AudioItem {
  id: string;
  text: string;
  audioUrl: string;
  type: 'english' | 'translation';
  category?: string;
}

export interface Category {
  name: string;
  count: number;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor(
    private progressService: ProgressService
  ) {}

  // Load audio data and organize by categories
  getAudioData(language: string): Observable<{categories: Category[], audioItems: AudioItem[]}> {
    return from(
      this.tryMultiplePaths(language).then(result => {
        if (!result) {
          return { categories: [], audioItems: [] };
        }
        return this.processAudioData(result.audioData, language);
      })
    ).pipe(
      tap(async (result) => {
        try {
          console.log(`User accessed ${language} audio data`);
        } catch (error) {
          console.error('Error tracking language access:', error);
        }
      }),
      catchError(error => {
        console.error('Error loading audio data:', error);
        return of({ categories: [], audioItems: [] });
      })
    );
  }

  private async tryMultiplePaths(language: string): Promise<{audioData: any, path: string} | null> {
    const pathVariations = [
      `${language}/Beginner Lessons/Short form Audio`,
      `${language}/Beginner Lessons/Short form Audios`,
      `${language}/Beginner Lessons/Short form Recordings`,
      `${language}/Beginner Lessons/Short Form recording`,
      `${language}/Beginner Lessons/Short Form Audio`,
      `${language}/Beginner Lessons/Short Form Audios`, 
      `${language}/Beginner Lessons/Short Form Recordings`,
      `${language}/Beginner Lessons/Short form audio recordings`,
    ];

    for (const path of pathVariations) {
      try {
        const snapshot = await get(ref(db, path));
        if (snapshot.exists()) {
          console.log(`✅ Found audio data at: ${path}`);
          return { audioData: snapshot.val(), path };
        }
      } catch (error) {
        // Continue to next path
      }
    }
    
    console.warn(`❌ No audio data found for ${language}`);
    return null;
  }

  private processAudioData(audioData: any, language: string): {categories: Category[], audioItems: AudioItem[]} {
    const audioItems: AudioItem[] = [];
    const categoryMap = new Map<string, number>();

    // Process all audio entries
    Object.keys(audioData).forEach(key => {
      const audioUrl = audioData[key];
      const { id, text, type, category } = this.parseAudioKey(key, language);
      
      if (id && text) {
        audioItems.push({
          id,
          text: this.cleanText(text),
          audioUrl,
          type,
          category
        });

        // Count items per category
        if (category) {
          categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
        }
      }
    });

    // Sort audio items by ID
    audioItems.sort((a, b) => parseInt(a.id) - parseInt(b.id));

    // Create categories
    const categories: Category[] = Array.from(categoryMap.entries()).map(([name, count]) => ({
      name,
      count,
      icon: this.getCategoryIcon(name)
    }));

    // Sort categories by count (descending)
    categories.sort((a, b) => b.count - a.count);

    // Add "All" category
    categories.unshift({
      name: 'all',
      count: audioItems.length,
      icon: 'list-outline'
    });

    return { categories, audioItems };
  }

  private parseAudioKey(key: string, language: string): { id: string; text: string; type: 'english' | 'translation'; category?: string } {
    const idMatch = key.match(/^(\d+)/);
    const id = idMatch ? idMatch[1] : '';
    let text = key.replace(/^\d+[-_\s]*/, '').trim();
    
    const idNum = parseInt(id);
    
    // SIMPLIFIED: Odd IDs = English, Even IDs = Translation
    if (idNum % 2 === 1) {
      return { id, text, type: 'english', category: this.getEnglishCategory(text, idNum) };
    } else {
      return { id, text, type: 'translation', category: 'Translations' };
    }
  }

  private getEnglishCategory(text: string, id: number): string {
    const lowerText = text.toLowerCase();
    
    // Questions
    if (lowerText.includes('how do you') || 
        lowerText.includes('how are you') || 
        lowerText.includes('what is') || 
        lowerText.includes('what does') ||
        lowerText.includes('can you') ||
        lowerText.includes('could you') ||
        lowerText.endsWith('?')) {
      return 'Questions';
    }
    
    // Responses
    if (lowerText.includes('i am') || 
        lowerText.includes("i'm") ||
        lowerText.includes('thank you') ||
        lowerText.includes('thanks') ||
        lowerText.includes('sorry') ||
        lowerText.includes('fine') ||
        lowerText.includes('response') ||
        lowerText.includes('reply') ||
        lowerText.includes('answer')) {
      return 'Responses';
    }
    
    // Vocabulary (Countries, Nationalities)
    if (lowerText.includes('south africa') || 
        lowerText.includes('nigeria') || 
        lowerText.includes('congo') || 
        lowerText.includes('mexico') ||
        lowerText.includes('american') ||
        lowerText.includes('english') ||
        lowerText.includes('french') ||
        lowerText.includes('chinese') ||
        lowerText.includes('indian') ||
        lowerText.includes('irish') ||
        lowerText.includes('country') ||
        lowerText.includes('nationality')) {
      return 'Vocabulary';
    }
    
    // Greetings & Expressions
    if (lowerText.includes('hello') || 
        lowerText.includes('hi') ||
        lowerText.includes('goodbye') ||
        lowerText.includes('have a good day') || 
        lowerText.includes('good morning') || 
        lowerText.includes('good afternoon') ||
        lowerText.includes('good evening') ||
        lowerText.includes('good night') ||
        lowerText.includes('nice to meet you') ||
        lowerText.includes('see you later') ||
        lowerText.includes('how is it going')) {
      return 'Expressions';
    }
    
    // Grammar & Verbs
    if (lowerText.includes('to be') || 
        lowerText.includes('i am') ||
        lowerText.includes('you are') ||
        lowerText.includes('he is') ||
        lowerText.includes('she is') ||
        lowerText.includes('we are') ||
        lowerText.includes('they are') ||
        lowerText.includes('i have') ||
        lowerText.includes('you have') ||
        lowerText.includes('he has') ||
        lowerText.includes('she has') ||
        lowerText.includes('we have') ||
        lowerText.includes('they have') ||
        lowerText.includes('verb') ||
        lowerText.includes('form') ||
        lowerText.includes('mode') ||
        lowerText.includes('tense')) {
      return 'Grammar';
    }
    
    // Requests & Help
    if (lowerText.includes('can i have') || 
        lowerText.includes('could you lend') ||
        lowerText.includes('borrow me') ||
        lowerText.includes('help me') ||
        lowerText.includes('please') ||
        lowerText.includes('pardon') ||
        lowerText.includes('say that again')) {
      return 'Requests';
    }
    
    // Introduction
    if (lowerText.includes('introduce yourself') || 
        lowerText.includes('my name is') ||
        lowerText.includes('i am from') ||
        lowerText.includes('unit 2')) {
      return 'Introduction';
    }
    
    // Apologies
    if (lowerText.includes('sorry') || 
        lowerText.includes('apologize') ||
        lowerText.includes('pardon') ||
        lowerText.includes('excuse me')) {
      return 'Apologies';
    }
    
    // General fallback
    return 'General';
  }

  private cleanText(text: string): string {
    return text
      .replace(/[_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private getCategoryIcon(categoryName: string): string {
    const icons: { [key: string]: string } = {
      'all': 'list-outline',
      'Questions': 'help-circle-outline',
      'Translations': 'language-outline',
      'Responses': 'chatbubble-outline',
      'Expressions': 'flash-outline',
      'Grammar': 'school-outline',
      'Vocabulary': 'book-outline',
      'Requests': 'hand-left-outline',
      'Introduction': 'person-add-outline',
      'Apologies': 'heart-outline',
      'General': 'document-outline'
    };
    return icons[categoryName] || 'bookmark-outline';
  }

  // Convert to direct download URL
  convertToDirectUrl(url: string): string {
    const match = url.match(/\/d\/([^\/]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=download&id=${match[1]}`;
    }
    return url;
  }

  getProxyUrl(originalUrl: string): string {
    return `https://corsproxy.io/?${encodeURIComponent(originalUrl)}`;
  }

  // Helper method to get total items per category
  getCategoryTotalItems(language: string, category: string): Observable<number> {
    return from(
      this.tryMultiplePaths(language).then(result => {
        if (!result || !result.audioData) {
          return 0;
        }

        // Count items in this category
        let count = 0;
        Object.keys(result.audioData).forEach(key => {
          const { id, type } = this.parseAudioKey(key, language);
          
          // For English items, check if they belong to the category
          if (type === 'english') {
            const itemCategory = this.getEnglishCategory(key.replace(/^\d+[-_\s]*/, '').trim(), parseInt(id));
            if (itemCategory === category) {
              count++;
            }
          }
        });

        return count;
      })
    );
  }

  // Get category progress for a specific language
  async getCategoryProgress(language: string, category: string): Promise<{
    completed: number;
    total: number;
    percentage: number;
  }> {
    try {
      // Get total items in category
      const totalItems = await this.getCategoryTotalItems(language, category).toPromise() || 0;
      
      // Get completed items from progress service
      const progress = await this.progressService.getLanguageProgress(language);
      const completed = progress?.categories?.[category]?.completed || 0;
      
      const percentage = totalItems > 0 ? Math.min(Math.round((completed / totalItems) * 100), 100) : 0;
      
      return {
        completed,
        total: totalItems,
        percentage
      };
    } catch (error) {
      console.error('Error getting category progress:', error);
      return {
        completed: 0,
        total: 0,
        percentage: 0
      };
    }
  }

  // Get all categories with progress
  async getCategoriesWithProgress(language: string): Promise<Array<Category & { progress: number }>> {
    try {
      const result = await this.getAudioData(language).toPromise();
      if (!result) {
        return [];
      }

      const categoriesWithProgress = await Promise.all(
        result.categories.map(async (category) => {
          const progress = await this.getCategoryProgress(language, category.name);
          return {
            ...category,
            progress: progress.percentage
          };
        })
      );

      return categoriesWithProgress;
    } catch (error) {
      console.error('Error getting categories with progress:', error);
      return [];
    }
  }
}