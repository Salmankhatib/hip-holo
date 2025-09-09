import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  email = 'salman@mail.com';
  password = '1234';
  isLoggedIn = signal(false);

  login(email: string, password: string): boolean {
    const success = email === this.email && password === this.password;
    this.isLoggedIn.set(success);
    return success;
  }

  logout() {
    this.isLoggedIn.set(false);
  }
}
