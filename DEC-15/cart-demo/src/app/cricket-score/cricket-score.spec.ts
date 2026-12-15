import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CricketScore } from './cricket-score';

describe('CricketScore', () => {
  let component: CricketScore;
  let fixture: ComponentFixture<CricketScore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CricketScore],
    }).compileComponents();

    fixture = TestBed.createComponent(CricketScore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds runs and resets the score', async () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('.score')?.textContent?.trim()).toBe('0');

    page.querySelector<HTMLButtonElement>('.run-1')!.click();
    page.querySelector<HTMLButtonElement>('.run-4')!.click();
    page.querySelector<HTMLButtonElement>('.run-6')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.score')?.textContent?.trim()).toBe('11');

    page.querySelector<HTMLButtonElement>('.reset')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.score')?.textContent?.trim()).toBe('0');
  });

  it('gives a late subscriber the current score and updates both subscribers', async () => {
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('.subscriber-1 button')!.click();
    page.querySelector<HTMLButtonElement>('.run-4')!.click();
    await fixture.whenStable();

    expect(page.querySelector('.subscriber-1 .subscriber-score')?.textContent?.trim()).toBe('4');
    expect(page.querySelector('.subscriber-2 .subscriber-score')?.textContent?.trim()).toBe('-');

    page.querySelector<HTMLButtonElement>('.subscriber-2 button')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.subscriber-2 .subscriber-score')?.textContent?.trim()).toBe('4');

    page.querySelector<HTMLButtonElement>('.run-6')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.subscriber-1 .subscriber-score')?.textContent?.trim()).toBe('10');
    expect(page.querySelector('.subscriber-2 .subscriber-score')?.textContent?.trim()).toBe('10');

    page.querySelector<HTMLButtonElement>('.reset')!.click();
    await fixture.whenStable();
    expect(page.querySelector('.subscriber-1 .subscriber-score')?.textContent?.trim()).toBe('0');
    expect(page.querySelector('.subscriber-2 .subscriber-score')?.textContent?.trim()).toBe('0');
  });
});
