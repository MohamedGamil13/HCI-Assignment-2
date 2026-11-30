import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserListComponent } from './user-list.component';
import { UserService } from '../../services/user.service';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: UserService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      providers: [UserService]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    fixture.detectChanges();
  });

  it('should create the user list component', () => {
    expect(component).toBeTruthy();
  });

  it('should show friendly empty state when no users are registered', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.empty-state')).toBeTruthy();
    expect(compiled.textContent).toContain('No registered users yet');
  });

  it('should display registered users when present', () => {
    userService.addUser({ username: 'user1', password: 'password1' });
    userService.addUser({ username: 'user2', password: 'password2' });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const userItems = compiled.querySelectorAll('.user-item');
    expect(userItems.length).toBe(2);
    expect(compiled.querySelector('.empty-state')).toBeFalsy();
  });

  it('should correctly evaluate password length < 5', () => {
    expect(component.isPasswordShort('abc')).toBeTrue();     // length 3 -> true
    expect(component.isPasswordShort('abcd')).toBeTrue();    // length 4 -> true
    expect(component.isPasswordShort('abcde')).toBeFalse();   // length 5 -> false
    expect(component.isPasswordShort('abcdef')).toBeFalse();  // length 6 -> false
  });

  it('should highlight username in RED when password length < 5', () => {
    userService.addUser({ username: 'short_user', password: '123' }); // length 3
    userService.addUser({ username: 'normal_user', password: '12345' }); // length 5
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const userElements = compiled.querySelectorAll('.user-item');
    expect(userElements.length).toBe(2);

    const firstUserName = userElements[0].querySelector('.user-name');
    const secondUserName = userElements[1].querySelector('.user-name');

    // short_user (password length 3) has short-password class
    expect(firstUserName?.classList.contains('short-password')).toBeTrue();

    // normal_user (password length 5) does NOT have short-password class
    expect(secondUserName?.classList.contains('short-password')).toBeFalse();
  });

  it('should delete a user when clicking their item and update list immediately', () => {
    userService.addUser({ username: 'alice', password: 'password123' });
    userService.addUser({ username: 'bob', password: 'password456' });
    fixture.detectChanges();

    let userItems = fixture.nativeElement.querySelectorAll('.user-item');
    expect(userItems.length).toBe(2);

    // Click the first user (alice)
    component.onDeleteUser('alice');
    fixture.detectChanges();

    userItems = fixture.nativeElement.querySelectorAll('.user-item');
    expect(userItems.length).toBe(1);
    expect(component.users.length).toBe(1);
    expect(component.users[0].username).toBe('bob');
  });

  it('should display empty state again after deleting all users', () => {
    userService.addUser({ username: 'alice', password: '12345' });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.empty-state')).toBeFalsy();

    component.onDeleteUser('alice');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.empty-state')).toBeTruthy();
    expect(component.users.length).toBe(0);
  });
});
