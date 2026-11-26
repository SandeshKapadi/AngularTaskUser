import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  auth = inject(Auth);
  router = inject(Router);
 user = this.auth.getCurrentUser();

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
