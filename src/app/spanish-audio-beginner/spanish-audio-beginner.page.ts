

import { Component, OnInit, OnDestroy } from '@angular/core';
import { LanguageService, AudioItem, Category } from '../services/language.service';
import { Howl } from 'howler';
import { ToastController } from '@ionic/angular';
    
@Component({
  selector: 'app-spanish-audio-beginner',
  templateUrl: './spanish-audio-beginner.page.html',
  styleUrls: ['./spanish-audio-beginner.page.css'],
})

  export class SpanishAudioBeginnerPage implements OnInit, OnDestroy {
      // Data
      categories: Category[] = [];
      audioItems: AudioItem[] = [];
      
      // UI State
      isLoading = true;
      error: string = '';
      selectedCategory = 'all';
      viewMode: 'categories' | 'items' = 'categories';
      
      // Audio
      currentPlayingItem: AudioItem | null = null;
      audioPlayer: Howl | null = null;
      
      constructor(
        private languageService: LanguageService,
        private toastController: ToastController
      ) {}
      
      ngOnInit() {
        this.loadAudioData();
      }
      
      ngOnDestroy() {
        this.stopAudio();
      }
      
      // Load audio data
      loadAudioData() {
        this.isLoading = true;
        this.error = '';
        
        this.languageService.getAudioData('Spanish').subscribe({
          next: (data) => {
            this.categories = data.categories;
            this.audioItems = data.audioItems;
            this.isLoading = false;
            
            // Check if no data was found
            if (this.audioItems.length === 0) {
              this.error = 'No audio data found for Spanish. Please check back later.';
            }
          },
          error: (err) => {
            this.error = 'Failed to load audio data. Please try again.';
            this.isLoading = false;
            console.error('Error loading audio data:', err);
          }
        });
      }
      
      // Filter by category - SHOW ONLY RELEVANT ITEMS
      selectCategory(category: Category) {
        this.selectedCategory = category.name;
        
        if (category.name === 'all') {
          this.viewMode = 'items';
        } else {
          this.viewMode = 'items';
        }
      }
      
      // Back to categories
      backToCategories() {
        this.viewMode = 'categories';
        this.stopAudio();
      }
      
      // Audio Functions
      async playAudio(item: AudioItem) {
        // If clicking the same item that's currently playing, stop it
        if (this.isAudioPlaying(item)) {
          this.stopAudio();
          return;
        }
        
        // Stop any currently playing audio
        this.stopAudio();
        
        // Check if audio URL exists
        if (!item.audioUrl) {
          console.warn('No audio available for:', item.text);
          await this.showAudioNotAvailableToast(item.text);
          return;
        }
        
        this.currentPlayingItem = item;
        
        // Convert to direct download URL and create proxy URL
        const directUrl = this.languageService.convertToDirectUrl(item.audioUrl);
        const proxyUrl = this.languageService.getProxyUrl(directUrl);
        
        console.log('Trying audio via proxy:', item.text, 'URL:', proxyUrl);
        
        this.tryPlayWithProxy(item, proxyUrl, directUrl);
      }
    
      // Toast for missing audio
      async showAudioNotAvailableToast(text: string) {
        const toast = await this.toastController.create({
          message: `Audio for "${text}" will be available soon!`,
          duration: 3000,
          position: 'bottom',
          color: 'warning',
          buttons: [{ text: 'OK', role: 'cancel' }]
        });
        await toast.present();
      }
    
      // Play audio with proxy
      private tryPlayWithProxy(item: AudioItem, proxyUrl: string, directUrl: string) {
        this.audioPlayer = new Howl({
          src: [proxyUrl],
          html5: true,
          preload: true,
          format: ['m4a', 'mp3', 'aac', 'wav'],
          onplay: () => {
            console.log('✅ Audio started via proxy:', item.text);
          },
          onload: () => {
            console.log('✅ Audio loaded successfully via proxy');
          },
          onend: () => {
            console.log('Finished:', item.text);
            this.currentPlayingItem = null;
            this.audioPlayer = null;
          },
          onloaderror: (id, error) => {
            console.error('❌ Proxy load error:', item.text, error);
            this.handleAudioError(item, directUrl);
          },
          onplayerror: (id, error) => {
            console.error('❌ Proxy play error:', item.text, error);
            this.handleAudioError(item, directUrl);
          }
        });
        
        this.audioPlayer.play();
      }
    
      // Fallback to direct URL
      private handleAudioError(item: AudioItem, directUrl: string) {
        this.stopAudio();
        
        console.log('Trying fallback to direct URL for:', item.text);
        
        this.audioPlayer = new Howl({
          src: [directUrl],
          html5: true,
          format: ['m4a', 'mp3', 'aac', 'wav'],
          onplay: () => {
            console.log('✅ Audio started via direct URL (fallback)');
          },
          onend: () => {
            console.log('Finished:', item.text);
            this.currentPlayingItem = null;
            this.audioPlayer = null;
          },
          onloaderror: (id, error) => {
            console.error('❌ Direct URL also failed:', error);
            this.currentPlayingItem = null;
            this.audioPlayer = null;
            this.showFinalError(item.text);
          },
          onplayerror: (id, error) => {
            console.error('❌ Direct URL play error:', error);
            this.currentPlayingItem = null;
            this.audioPlayer = null;
            this.showFinalError(item.text);
          }
        });
    
        this.audioPlayer.play();
      }
    
      // Audio state management
      stopAudio() {
        if (this.audioPlayer) {
          this.audioPlayer.stop();
          this.audioPlayer.unload();
          this.audioPlayer = null;
        }
        this.currentPlayingItem = null;
      }
    
      isAudioPlaying(item: AudioItem): boolean {
        return this.currentPlayingItem === item && this.audioPlayer?.playing();
      }
    
      async showFinalError(trackName: string) {
        const toast = await this.toastController.create({
          message: `Cannot play "${trackName}". Please check your internet connection and try again.`,
          duration: 4000,
          position: 'bottom',
          color: 'danger',
          buttons: [{ text: 'OK', role: 'cancel' }]
        });
        await toast.present();
      }
    
      // Get items grouped by pairs (English + Translation) - FIXED FOR HEADINGS
      getGroupedItems(): any[] {
        const groups = [];
        const processedIds = new Set<string>();
        
        // Get the items to display based on selected category
        let itemsToDisplay = this.audioItems;
        
        if (this.selectedCategory !== 'all') {
          // For specific categories, we need to include English items and their translations
          const categoryEnglishItems = this.audioItems.filter(item => 
            item.category === this.selectedCategory && item.type === 'english'
          );
          
          const relatedIds = new Set<string>();
          
          // Add English items and their translations
          categoryEnglishItems.forEach(englishItem => {
            relatedIds.add(englishItem.id);
            const translationId = (parseInt(englishItem.id) + 1).toString();
            const translation = this.audioItems.find(item => item.id === translationId);
            if (translation) relatedIds.add(translationId);
          });
          
          // Add translation items and their English
          const categoryTranslationItems = this.audioItems.filter(item => 
            item.category === this.selectedCategory && item.type === 'translation'
          );
          
          categoryTranslationItems.forEach(translationItem => {
            relatedIds.add(translationItem.id);
            const englishId = (parseInt(translationItem.id) - 1).toString();
            const english = this.audioItems.find(item => item.id === englishId);
            if (english) relatedIds.add(englishId);
          });
          
          itemsToDisplay = this.audioItems.filter(item => relatedIds.has(item.id));
        }
        
        // Sort items by ID to ensure proper ordering
        const sortedItems = [...itemsToDisplay].sort((a, b) => parseInt(a.id) - parseInt(b.id));
        
        // Simple pairing: English (odd) + Translation (even)
        for (let i = 0; i < sortedItems.length; i++) {
          const item = sortedItems[i];
          
          if (processedIds.has(item.id)) continue;
          
          if (item.type === 'english') {
            // Look for the next item which should be the translation
            const translation = sortedItems.find(t => 
              parseInt(t.id) === parseInt(item.id) + 1 && 
              t.type === 'translation' && 
              !processedIds.has(t.id)
            );
            
            groups.push({
              english: item,
              translation: translation || null
            });
            
            processedIds.add(item.id);
            if (translation) processedIds.add(translation.id);
          } else if (item.type === 'translation' && !processedIds.has(item.id)) {
            // Orphaned translation
            groups.push({
              english: null,
              translation: item
            });
            processedIds.add(item.id);
          }
        }
        
        // Sort groups by English ID or Translation ID
        groups.sort((a, b) => {
          const aId = a.english ? parseInt(a.english.id) : a.translation ? parseInt(a.translation.id) : 0;
          const bId = b.english ? parseInt(b.english.id) : b.translation ? parseInt(b.translation.id) : 0;
          return aId - bId;
        });
        
        return groups;
      }
    
      // Get total items count
      get totalItems(): number {
        return this.audioItems.length;
      }
    
      // Clean category name for display
      getDisplayCategoryName(categoryName: string): string {
        return categoryName === 'all' ? 'All Items' : categoryName;
      }
    }