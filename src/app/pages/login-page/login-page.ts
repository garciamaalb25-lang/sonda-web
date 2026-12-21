import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal('');

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  formSubmit() {
    const { email, password } = this.loginForm.value;

    this.authService.login(email ?? '', password ?? '').subscribe({
      next: (response) => {
        if (response.user.role !== 'admin') {
          this.authService.logout();
          this.errorMessage.set('Solo los administradores pueden entrar en este panel.');
          return;
        }
        this.router.navigate(['/']);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(error.error?.message ?? 'No se pudo iniciar sesión.');
      },
    });
  }
}
