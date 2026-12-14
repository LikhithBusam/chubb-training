import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountRegistration } from './account-registration';

describe('AccountRegistration', () => {
  let component: AccountRegistration;
  let fixture: ComponentFixture<AccountRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('requires a 10-digit mobile number that does not start with zero', () => {
    const mobile = component.registrationForm.controls.mobile;

    expect(mobile.hasError('required')).toBe(true);
    mobile.setValue('0123456789');
    expect(mobile.hasError('invalidMobile')).toBe(true);
    mobile.setValue('12345');
    expect(mobile.hasError('invalidMobile')).toBe(true);
    mobile.setValue('1234567890');
    expect(mobile.valid).toBe(true);
  });
});
