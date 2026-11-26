import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { AuthUser } from '../../core/models/user';
import { Role } from '../../core/models/role';
import { VisitTracker } from '../../core/services/visit-tracker';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  readonly user: AuthUser | null;

  constructor(private auth: Auth, private visitTracker: VisitTracker) {
    this.user = this.auth.getCurrentUser();
  }

  ngOnInit(): void {
    if (this.user?.role === Role.Member) {
      this.visitTracker.trackVisit(this.user.username, 'home');
    }
  }
}
