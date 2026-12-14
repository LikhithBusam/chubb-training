import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormArray } from './form-array';

describe('FormArray', () => {
  let component: FormArray;
  let fixture: ComponentFixture<FormArray>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormArray],
    }).compileComponents();

    fixture = TestBed.createComponent(FormArray);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds and removes skills and displays the empty state', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const addButton = Array.from(element.querySelectorAll('button'))
      .find(button => button.textContent?.trim() === 'Add Skill')!;

    expect(element.querySelectorAll('[formArrayName="skills"] input')).toHaveLength(1);
    addButton.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('[formArrayName="skills"] input')).toHaveLength(2);

    for (let remaining = 1; remaining >= 0; remaining--) {
      element.querySelector<HTMLButtonElement>('[formArrayName="skills"] button')!.click();
      await fixture.whenStable();
      expect(element.querySelectorAll('[formArrayName="skills"] input')).toHaveLength(remaining);
    }

    expect(element.textContent).toContain('No skills added.');
  });

  it('requires a name and a skill and displays the entered values', async () => {
    const element: HTMLElement = fixture.nativeElement;
    const name = element.querySelector<HTMLInputElement>('input[formControlName="name"]')!;
    const skill = element.querySelector<HTMLInputElement>('[formArrayName="skills"] input')!;
    const submit = element.querySelector<HTMLButtonElement>('button[type="submit"]')!;

    expect(submit.disabled).toBe(true);
    name.value = 'Alex';
    name.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(submit.disabled).toBe(true);

    skill.value = 'Angular';
    skill.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(submit.disabled).toBe(false);
    expect(element.querySelector('pre')?.textContent).toContain('Angular');
    expect(element.querySelector('pre')?.textContent).toContain('Alex');
  });
});
