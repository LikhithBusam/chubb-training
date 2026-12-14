import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormAssessment } from './form-assessment';

describe('FormAssessment', () => {
  let component: FormAssessment;
  let fixture: ComponentFixture<FormAssessment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAssessment],
    }).compileComponents();

    fixture = TestBed.createComponent(FormAssessment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
