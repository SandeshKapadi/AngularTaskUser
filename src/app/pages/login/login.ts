import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  readonly auth = inject(Auth);
  readonly router = inject(Router);

  readonly loginForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  error = '';
  showPassword = false;

  get username(): string {
    return this.loginForm.controls.username.value;
  }

  set username(value: string) {
    this.loginForm.controls.username.setValue(value);
  }

  get password(): string {
    return this.loginForm.controls.password.value;
  }

  set password(value: string) {
    this.loginForm.controls.password.setValue(value);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.error = 'Please enter both username and password.';
      return;
    }

    const username = this.loginForm.controls.username.value.trim();
    const password = this.loginForm.controls.password.value;

    if (this.auth.login(username, password)) {
      this.error = '';
      void this.router.navigate(['/home']);
    } else {
      this.error = 'Invalid username or password.';
    }
  }
}
