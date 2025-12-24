import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../login.service';
import { of } from 'rxjs';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let loginServiceSpy: jasmine.SpyObj<LoginService>;

  beforeEach(async () => {
    // Create a spy for LoginService
    loginServiceSpy = jasmine.createSpyObj('LoginService', ['register']);

    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [RegisterComponent],
      providers: [{ provide: LoginService, useValue: loginServiceSpy }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call register method when validate_register() is called', () => {
    const mockForm: any = { value: { username: 'testUser', password: 'testPass',email:'testUser@gmail.com',roles:'Admin' } };
    loginServiceSpy.register.and.returnValue(of('User Registered Successfully'));

    component.validate_register(mockForm);
    
    expect(loginServiceSpy.register).toHaveBeenCalledWith(mockForm.value);
  });

  it('should log "User registering" when validate_register() is called', () => {
    spyOn(console, 'log');
    const mockForm: any = { value: { username: 'testUser', password: 'testPass' } };

    component.validate_register(mockForm);
    
    expect(console.log).toHaveBeenCalledWith('User registering');
  });
});
