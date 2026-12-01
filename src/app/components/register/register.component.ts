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
  private isResetting: boolean = false;

  constructor(private userService: UserService) {}

  /**
   * Clears duplicate error and success messages when username changes.
   */
  onUsernameChange(): void {
    if (this.isResetting) {
      return;
    }
    if (this.duplicateError) {
      this.duplicateError = '';
    }
    if (this.successMessage) {
      this.successMessage = '';
    }
  }

  /**
   * Clears success message when password changes.
   */
  onPasswordChange(): void {
    if (this.isResetting) {
      return;
    }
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
      this.successMessage = '';
      return;
    }

    // Add user via UserService
    const added = this.userService.addUser({
      username: trimmedUsername,
      password: this.password
    });

    if (added) {
      // Suppress change-listener resets during programmatic form reset
      this.isResetting = true;
      form.resetForm();
      this.username = '';
      this.password = '';
      this.duplicateError = '';
      this.isResetting = false;

      // Set success feedback
      this.successMessage = `User "${trimmedUsername}" was successfully registered!`;
    }
  }
}
