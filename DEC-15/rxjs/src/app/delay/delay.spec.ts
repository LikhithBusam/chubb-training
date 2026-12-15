import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Delay } from './delay';

describe('Delay', () => {
  let component: Delay;
  let fixture: ComponentFixture<Delay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Delay],
    }).compileComponents();

    fixture = TestBed.createComponent(Delay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
