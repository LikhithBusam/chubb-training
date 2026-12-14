import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkExprience } from './work-exprience';

describe('WorkExprience', () => {
  let component: WorkExprience;
  let fixture: ComponentFixture<WorkExprience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkExprience],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkExprience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
