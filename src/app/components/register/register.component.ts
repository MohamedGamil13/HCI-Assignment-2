import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  duplicateError: string = '';
  successMessage: string = '';

  constructor(private userService: UserService) {}

  /**
   * Clears the duplicate error and success messages when username changes.
   */
  onUsernameChange(): void {
    if (this.duplicateError) {
      this.duplicateError = '';
    }
    if (this.successMessage) {
      this.successMessage = '';
    }
  }

  /**
   * Clears the success message when password changes.
   */
  onPasswordChange(): void {
    if (this.successMessage) {
      this.successMessage = '';
    }
  }

  /**
   * Handles form submission for registering a new user.
   */
  onSubmit(form: NgForm): void {
    const trimmedUsername = this.username ? this.username.trim() : '';

    // Validate non-empty and non-whitespace username
    if (!trimmedUsername) {
      return;
    }

    // Validate non-empty password
    if (!this.password) {
      return;
    }

    // Check for existing/duplicate username
    if (this.userService.userExists(trimmedUsername)) {
      this.duplicateError = `Username "${trimmedUsername}" already exists. Please choose a different username.`;
      return;
    }

    // Add user via UserService
    const added = this.userService.addUser({
      username: trimmedUsername,
      password: this.password
    });

    if (added) {
      this.successMessage = `User "${trimmedUsername}" was successfully registered!`;
      this.duplicateError = '';
      form.resetForm();
      this.username = '';
      this.password = '';
    }
  }
}
