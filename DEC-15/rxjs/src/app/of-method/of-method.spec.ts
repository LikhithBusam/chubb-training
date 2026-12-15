import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OfMethod } from './of-method';

describe('OfMethod', () => {
  let component: OfMethod;
  let fixture: ComponentFixture<OfMethod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfMethod],
    }).compileComponents();

    fixture = TestBed.createComponent(OfMethod);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
