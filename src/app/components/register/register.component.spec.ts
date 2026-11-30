import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RegisterComponent } from './register.component';
import { UserService } from '../../services/user.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let userService: UserService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      imports: [FormsModule],
      providers: [UserService]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    fixture.detectChanges();
  });

  it('should create the register component', () => {
    expect(component).toBeTruthy();
  });

  it('should register a new user successfully and clear the form', () => {
    component.username = 'new_user';
    component.password = 'pass123';
    const formMock = { resetForm: jasmine.createSpy('resetForm') } as any;

    component.onSubmit(formMock);

    expect(userService.getUsers().length).toBe(1);
    expect(userService.getUsers()[0].username).toBe('new_user');
    expect(component.successMessage).toContain('successfully registered');
    expect(component.duplicateError).toBe('');
    expect(component.username).toBe('');
    expect(component.password).toBe('');
    expect(formMock.resetForm).toHaveBeenCalled();
  });

  it('should prevent registering duplicate usernames and display an error', () => {
    userService.addUser({ username: 'existing_user', password: 'password1' });

    component.username = 'existing_user';
    component.password = 'another_password';
    const formMock = { resetForm: jasmine.createSpy('resetForm') } as any;

    component.onSubmit(formMock);

    expect(userService.getUsers().length).toBe(1);
    expect(component.duplicateError).toContain('already exists');
    expect(formMock.resetForm).not.toHaveBeenCalled();
  });

  it('should prevent registering duplicate usernames with different casing', () => {
    userService.addUser({ username: 'Existing_User', password: 'password1' });

    component.username = 'existing_user';
    component.password = 'another_password';
    const formMock = { resetForm: jasmine.createSpy('resetForm') } as any;

    component.onSubmit(formMock);

    expect(userService.getUsers().length).toBe(1);
    expect(component.duplicateError).toContain('already exists');
  });

  it('should prevent registering whitespace-only or empty usernames', () => {
    component.username = '    ';
    component.password = 'password123';
    const formMock = { resetForm: jasmine.createSpy('resetForm') } as any;

    component.onSubmit(formMock);

    expect(userService.getUsers().length).toBe(0);
    expect(formMock.resetForm).not.toHaveBeenCalled();
  });

  it('should prevent registering when password is empty', () => {
    component.username = 'valid_user';
    component.password = '';
    const formMock = { resetForm: jasmine.createSpy('resetForm') } as any;

    component.onSubmit(formMock);

    expect(userService.getUsers().length).toBe(0);
    expect(formMock.resetForm).not.toHaveBeenCalled();
  });

  it('should clear duplicateError when the user edits the username', () => {
    component.duplicateError = 'Username already exists.';
    component.onUsernameChange();
    expect(component.duplicateError).toBe('');
  });

  it('should clear successMessage when username or password changes', () => {
    component.successMessage = 'Success!';
    component.onUsernameChange();
    expect(component.successMessage).toBe('');

    component.successMessage = 'Success!';
    component.onPasswordChange();
    expect(component.successMessage).toBe('');
  });
});
