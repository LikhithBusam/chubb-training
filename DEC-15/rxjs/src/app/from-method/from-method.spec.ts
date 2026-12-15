import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FromMethod } from './from-method';

describe('FromMethod', () => {
  let component: FromMethod;
  let fixture: ComponentFixture<FromMethod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromMethod],
    }).compileComponents();

    fixture = TestBed.createComponent(FromMethod);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
