import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  constructor(private userService: UserService) {}

  /**
   * Retrieves registered users from the shared UserService.
   */
  get users(): User[] {
    return this.userService.getUsers();
  }

  /**
   * Returns true if the password length is strictly fewer than 5 characters.
   * Condition: password.length < 5
   */
  isPasswordShort(password: string): boolean {
    return password.length < 5;
  }

  /**
   * Deletes a registered user when clicked.
   */
  onDeleteUser(username: string): void {
    this.userService.deleteUser(username);
  }
}
