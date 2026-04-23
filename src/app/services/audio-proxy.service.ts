// services/audio-proxy.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioProxyService {
  
  // Simple proxy using a public CORS proxy service
  private proxyUrl = 'https://cors-anywhere.herokuapp.com/'; // Public proxy
  // Or use your own proxy: private proxyUrl = '/api/audio/';

  constructor() {}

  getProxyAudioUrl(driveUrl: string): string {
    if (!driveUrl.includes('drive.google.com')) {
      return driveUrl;
    }
    
    const directDownloadUrl = this.convertToDirectDownload(driveUrl);
    
    // Use CORS proxy to avoid cross-origin issues
    return `${this.proxyUrl}${directDownloadUrl}`;
  }

  private convertToDirectDownload(driveUrl: string): string {
    const fileId = this.extractFileId(driveUrl);
    if (!fileId) return driveUrl;
    
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }

  private extractFileId(driveUrl: string): string {
    try {
      const url = new URL(driveUrl);
      
      if (url.pathname.includes('/d/')) {
        const pathParts = url.pathname.split('/');
        const fileIdIndex = pathParts.indexOf('d') + 1;
        return fileIdIndex > 0 && fileIdIndex < pathParts.length ? pathParts[fileIdIndex] : '';
      } else if (url.searchParams.has('id')) {
        return url.searchParams.get('id') || '';
      }
    } catch (error) {
      console.error('Error extracting file ID:', error);
    }
    return '';
  }
}