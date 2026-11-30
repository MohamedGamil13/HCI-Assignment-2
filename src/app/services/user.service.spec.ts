import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with an empty user list', () => {
    expect(service.getUsers()).toEqual([]);
  });

  it('should add a valid user and retrieve it', () => {
    const success = service.addUser({ username: 'john_doe', password: 'secret123' });
    expect(success).toBeTrue();
    const users = service.getUsers();
    expect(users.length).toBe(1);
    expect(users[0].username).toBe('john_doe');
    expect(users[0].password).toBe('secret123');
  });

  it('should trim usernames when adding a user', () => {
    const success = service.addUser({ username: '   jane_doe   ', password: 'mypassword' });
    expect(success).toBeTrue();
    const users = service.getUsers();
    expect(users[0].username).toBe('jane_doe');
  });

  it('should detect existing username case-insensitively', () => {
    service.addUser({ username: 'Alice', password: 'password123' });
    expect(service.userExists('Alice')).toBeTrue();
    expect(service.userExists('alice')).toBeTrue();
    expect(service.userExists('ALICE')).toBeTrue();
    expect(service.userExists('  alice  ')).toBeTrue();
    expect(service.userExists('bob')).toBeFalse();
  });

  it('should reject duplicate usernames regardless of case', () => {
    const first = service.addUser({ username: 'Alice', password: 'password1' });
    expect(first).toBeTrue();
    const second = service.addUser({ username: 'alice', password: 'password2' });
    expect(second).toBeFalse();
    expect(service.getUsers().length).toBe(1);
  });

  it('should reject empty or whitespace-only usernames', () => {
    expect(service.addUser({ username: '', password: '123' })).toBeFalse();
    expect(service.addUser({ username: '    ', password: '123' })).toBeFalse();
    expect(service.getUsers().length).toBe(0);
  });

  it('should reject empty passwords', () => {
    expect(service.addUser({ username: 'john', password: '' })).toBeFalse();
    expect(service.getUsers().length).toBe(0);
  });

  it('should delete a registered user by username', () => {
    service.addUser({ username: 'user1', password: 'pwd1' });
    service.addUser({ username: 'user2', password: 'pwd2' });
    expect(service.getUsers().length).toBe(2);

    const deleted = service.deleteUser('user1');
    expect(deleted).toBeTrue();
    expect(service.getUsers().length).toBe(1);
    expect(service.getUsers()[0].username).toBe('user2');
  });

  it('should return false when deleting a non-existent username', () => {
    const deleted = service.deleteUser('non_existent');
    expect(deleted).toBeFalse();
  });
});
