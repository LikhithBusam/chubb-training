import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonSubject } from './button-subject';

describe('ButtonSubject', () => {
  let component: ButtonSubject;
  let fixture: ComponentFixture<ButtonSubject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonSubject],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonSubject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
