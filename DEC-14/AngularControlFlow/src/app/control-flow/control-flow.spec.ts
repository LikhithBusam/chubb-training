import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlFlow } from './control-flow';

describe('ControlFlow', () => {
  let component: ControlFlow;
  let fixture: ComponentFixture<ControlFlow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlFlow],
    }).compileComponents();

    fixture = TestBed.createComponent(ControlFlow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders table rows inside tbody elements for hydration', () => {
    const tables = (fixture.nativeElement as HTMLElement).querySelectorAll('table');

    expect(tables).toHaveLength(3);
    for (const table of tables) {
      expect(table.querySelector(':scope > tbody')).not.toBeNull();
      expect(table.querySelector(':scope > tr')).toBeNull();
    }
  });

  it('shows the corresponding day when each numbered button is clicked', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const buttons = Array.from(element.querySelectorAll('button'))
      .filter(button => /^[1-7]$/.test(button.textContent?.trim() ?? ''));
    const names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    expect(buttons).toHaveLength(7);
    expect(element.textContent).toContain('Monday');

    for (const [index, button] of buttons.entries()) {
      button.click();
      await fixture.whenStable();
      expect(element.querySelector('h3')?.textContent).toContain(`Selected Day: ${index + 1}`);
      expect(element.textContent).toContain(names[index]);
    }
  });

  it('shows Invalid Day for an unsupported value', async () => {
    component.day.set(8);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Invalid Day');
  });

  it('deletes a city and updates the serial numbers', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const cityTable = element.querySelectorAll('table')[2];
    const rows = cityTable.querySelectorAll('tr');

    expect(rows).toHaveLength(6);
    expect(rows[1].textContent).toContain('Hyderabad');
    expect(rows[2].textContent).toContain('Mumbai');
    rows[2].querySelector('button')!.click();
    await fixture.whenStable();

    const updatedRows = cityTable.querySelectorAll('tr');
    expect(updatedRows).toHaveLength(5);
    expect(cityTable.textContent).not.toContain('Mumbai');
    expect(updatedRows[2].querySelector('td')?.textContent?.trim()).toBe('2');
    expect(updatedRows[2].textContent).toContain('Delhi');
  });

  it('clears cities and displays the empty message', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const clearButton = Array.from(element.querySelectorAll('button'))
      .find(button => button.textContent?.trim() === 'Clear All')!;

    clearButton.click();
    await fixture.whenStable();

    expect(element.querySelectorAll('table')[2].textContent).toContain('No cities available');
    expect(clearButton.disabled).toBe(true);
  });

  it('hides and shows the city list without losing its contents', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const toggleButton = Array.from(element.querySelectorAll('button'))
      .find(button => button.textContent?.trim() === 'Hide Cities')!;

    toggleButton.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('table')).toHaveLength(2);
    expect(toggleButton.textContent).toContain('Show Cities');

    toggleButton.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('table')[2].textContent).toContain('Hyderabad');
    expect(toggleButton.textContent).toContain('Hide Cities');
  });
});
