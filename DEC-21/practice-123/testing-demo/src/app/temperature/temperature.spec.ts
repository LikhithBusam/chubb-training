import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates the component', () => {
    expect(component).toBeTruthy();
  });

  it('starts at 24 degrees', () => {
    expect(component.temperature()).toBe(24);
  });

  it('increases the temperature by one degree', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('decreases the temperature by one degree', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('resets the temperature to 24 degrees', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('does not increase beyond 30 degrees', () => {
    for (let i = 0; i < 7; i++) {
      component.increase();
    }
    expect(component.temperature()).toBe(30);
  });

  it('does not decrease below 16 degrees', () => {
    for (let i = 0; i < 9; i++) {
      component.decrease();
    }
    expect(component.temperature()).toBe(16);
  });

  it('displays 25 degrees when Increase is clicked', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('#increase');
    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#temperature').textContent.trim()).toBe('25°C');
  });

  it('displays 23 degrees when Decrease is clicked', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('#decrease');
    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#temperature').textContent.trim()).toBe('23°C');
  });

  it('displays 24 degrees when Reset is clicked after increasing', () => {
    const increase: HTMLButtonElement = fixture.nativeElement.querySelector('#increase');
    const reset: HTMLButtonElement = fixture.nativeElement.querySelector('#reset');
    increase.click();
    reset.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#temperature').textContent.trim()).toBe('24°C');
  });
});
