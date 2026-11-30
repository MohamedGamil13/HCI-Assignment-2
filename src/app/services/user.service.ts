import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];

  constructor() {}

  /**
   * Returns all registered users.
   */
  getUsers(): User[] {
    return this.users;
  }

  /**
   * Checks whether a username already exists (case-insensitive comparison).
   */
  userExists(username: string): boolean {
    if (!username) {
      return false;
    }
    const normalized = username.trim().toLowerCase();
    return this.users.some(
      (user) => user.username.trim().toLowerCase() === normalized
    );
  }

  /**
   * Adds a new user if the username is unique and non-empty.
   * Returns true on success, false otherwise.
   */
  addUser(user: User): boolean {
    const trimmedUsername = user.username ? user.username.trim() : '';
    if (!trimmedUsername || !user.password) {
      return false;
    }

    if (this.userExists(trimmedUsername)) {
      return false;
    }

    this.users.push({
      username: trimmedUsername,
      password: user.password
    });
    return true;
  }

  /**
   * Deletes a user by username.
   * Returns true if a user was found and deleted, false otherwise.
   */
  deleteUser(username: string): boolean {
    const trimmed = username ? username.trim().toLowerCase() : '';
    const index = this.users.findIndex(
      (user) => user.username.trim().toLowerCase() === trimmed
    );
    if (index !== -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  }
}
