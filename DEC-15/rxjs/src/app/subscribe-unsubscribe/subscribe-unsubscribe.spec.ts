import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubscribeUnsubscribe } from './subscribe-unsubscribe';

describe('SubscribeUnsubscribe', () => {
  let component: SubscribeUnsubscribe;
  let fixture: ComponentFixture<SubscribeUnsubscribe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscribeUnsubscribe],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscribeUnsubscribe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
