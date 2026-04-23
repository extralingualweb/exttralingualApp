import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TranslateService } from '@ngx-translate/core'; // Add this

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  constructor(
    private router: Router,
    private authService: AuthService,
    private translate: TranslateService // Add this
  ) {}

  ngOnInit() {
    console.log('🏠 HomePage initialized');
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }
}