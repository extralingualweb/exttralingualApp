import { Injectable } from '@angular/core';
import { auth } from '../firebase.config';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  User,
  updateProfile,
  updateEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  deleteUser
} from 'firebase/auth';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  // Email/Password Registration
  async register(email: string, password: string): Promise<any> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  // Email/Password Login
  async login(email: string, password: string): Promise<any> {
    try {
      const loginPromise = signInWithEmailAndPassword(auth, email, password);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout after 30 seconds')), 30000)
      );
      
      const userCredential = await Promise.race([loginPromise, timeoutPromise]) as any;
      return { success: true, user: userCredential.user };
      
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  // Google Login
  async loginWithGoogle(): Promise<any> {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      
      const loginPromise = signInWithPopup(auth, provider);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout after 30 seconds')), 30000)
      );
      
      const userCredential = await Promise.race([loginPromise, timeoutPromise]) as any;
      return { success: true, user: userCredential.user };
      
    } catch (error: any) {
      return { 
        success: false, 
        error: this.getFriendlyErrorMessage(error.code)
      };
    }
  }

  // ============ b ============

  /**
   * Update user profile (display name and photo URL)
   */
  async updateUserProfile(displayName?: string, photoURL?: string): Promise<any> {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      const updates: any = {};
      if (displayName !== undefined) updates.displayName = displayName;
      if (photoURL !== undefined) updates.photoURL = photoURL;

      await updateProfile(user, updates);
      return { success: true, user };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Update user email
   */
  async updateUserEmail(newEmail: string, password: string): Promise<any> {
    const user = auth.currentUser;
    if (!user || !user.email) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      // First reauthenticate the user
      const credential = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, credential);
      
      // Then update email
      await updateEmail(user, newEmail);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Update user password
   */
  async updateUserPassword(currentPassword: string, newPassword: string): Promise<any> {
  const user = auth.currentUser;
  if (!user || !user.email) {
    return { success: false, error: 'No user logged in' };
  }

  try {
    // First reauthenticate with current password
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);
    
    // Then update password
    await updatePassword(user, newPassword);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: this.getFriendlyErrorMessage(error.code) };
  }
}

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(email: string): Promise<any> {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Reauthenticate user (required for sensitive operations)
   */
  async reauthenticateUser(password: string): Promise<any> {
    const user = auth.currentUser;
    if (!user || !user.email) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      const credential = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, credential);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Delete user account
   */
  async deleteUserAccount(password: string): Promise<any> {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      // Reauthenticate first
      if (user.email) {
        const credential = EmailAuthProvider.credential(user.email, password);
        await reauthenticateWithCredential(user, credential);
      }
      
      await deleteUser(user);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Check if user email is verified
   */
  isEmailVerified(): boolean {
    const user = auth.currentUser;
    return user ? user.emailVerified : false;
  }

  /**
   * Send email verification
   */
  async sendEmailVerification(): Promise<any> {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, error: 'No user logged in' };
    }

    try {
      // Note: sendEmailVerification is typically available on the user object
      // but might require additional imports. This is a placeholder.
      // You might need to import and use the appropriate method
      return { success: false, error: 'Feature not implemented yet' };
    } catch (error: any) {
      return { success: false, error: this.getFriendlyErrorMessage(error.code) };
    }
  }

  /**
   * Get user token (for API calls)
   */
  async getUserToken(): Promise<string | null> {
    const user = auth.currentUser;
    if (!user) return null;

    try {
      const token = await user.getIdToken();
      return token;
    } catch (error) {
      console.error('Error getting user token:', error);
      return null;
    }
  }

  /**
   * Check if user is logged in
   */
  isLoggedIn(): boolean {
    return !!auth.currentUser;
  }

  // ============ EXISTING METHODS ============

  // Logout
  async logout(): Promise<void> {
    try {
      await signOut(auth);
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  // Get current user
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Auth state listener
  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }

  // Get user profile
  getUserProfile(): Promise<any> {
    return new Promise((resolve, reject) => {
      const user = this.getCurrentUser();
      if (user) {
        resolve({
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          uid: user.uid,
          metadata: user.metadata,
          providerId: user.providerId,
          phoneNumber: user.phoneNumber
        });
      } else {
        reject('No user logged in');
      }
    });
  }

  // 💬 Friendly error translator
  private getFriendlyErrorMessage(code: string): string {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-credentials':
      case 'auth/wrong-password':
        return 'Incorrect email or password. Please try again.';
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled. Please contact support.';
      case 'auth/email-already-in-use':
        return 'This email is already registered. Try signing in instead.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/popup-closed-by-user':
        return 'Login was cancelled. Please try again.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection.';
      case 'auth/requires-recent-login':
        return 'Please log in again to perform this action.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      case 'auth/operation-not-allowed':
        return 'This operation is not allowed.';
      case 'auth/provider-already-linked':
        return 'This account is already linked with another provider.';
      default:
        return 'Something went wrong. Please try again later.';
    }
  }

  // ============ HELPER METHODS ============

  /**
   * Show toast message
   */
  async showToast(message: string, color: string = 'primary', duration: number = 2000) {
    const toast = await this.toastCtrl.create({
      message,
      duration,
      position: 'bottom',
      color
    });
    await toast.present();
  }

  /**
   * Get user provider (email, google, etc.)
   */
  getUserProvider(): string {
    const user = auth.currentUser;
    if (!user || !user.providerData || user.providerData.length === 0) {
      return 'unknown';
    }
    return user.providerData[0].providerId; // 'password', 'google.com', etc.
  }

  /**
   * Check if user can change password (only for email/password users)
   */
  canChangePassword(): boolean {
    return this.getUserProvider() === 'password';
  }
}