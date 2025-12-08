import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private cd = inject(ChangeDetectorRef);

    loginForm: FormGroup;
    showPassword = false;
    loginError = false;
    isLoading = false;

    constructor() {
        this.loginForm = this.fb.group({
            username: ['', [Validators.required]],
            password: ['', [Validators.required]]
        });

        this.loginForm.valueChanges.subscribe(() => {
            this.loginError = false;
        });
    }

    togglePassword() {
        this.showPassword = !this.showPassword;
    }

    isFieldInvalid(fieldName: string): boolean {
        const field = this.loginForm.get(fieldName);
        return !!field && field.invalid && (field.dirty || field.touched);
    }

    onSubmit() {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        this.isLoading = true;
        this.loginError = false;

        const { username, password } = this.loginForm.value;

        this.authService.login(username, password).subscribe({
            next: (response) => {
                if (response && response.access_token) {
                    this.authService.saveToken(response.access_token);
                    this.router.navigate(['/dashboard']);
                }
            },
            error: (err) => {
                console.error('Error de login:', err);

                this.loginError = true;
                this.isLoading = false;

                this.cd.detectChanges();
            }
        });
    }
}