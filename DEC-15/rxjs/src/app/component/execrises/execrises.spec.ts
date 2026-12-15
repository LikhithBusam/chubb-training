import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Execrises } from './execrises';

describe('Execrises', () => {
  let component: Execrises;
  let fixture: ComponentFixture<Execrises>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Execrises],
    }).compileComponents();

    fixture = TestBed.createComponent(Execrises);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
