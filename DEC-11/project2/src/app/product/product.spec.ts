import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductList } from './product';

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays the requested products and an initial category', () => {
    const element = fixture.nativeElement as HTMLElement;
    const rows = Array.from(element.querySelectorAll('tbody tr'));

    expect(rows.map(row => Array.from(row.querySelectorAll('td'))
      .slice(1, 5).map(cell => cell.textContent?.trim()))).toEqual([
      ['101', 'Laptop', '55000', '10'],
      ['102', 'Smartphone', '25000', '3'],
      ['103', 'Keyboard', '1500', '0'],
      ['104', 'Monitor', '12000', '15'],
      ['105', 'Mouse', '800', '2'],
    ]);
    expect(element.textContent).toContain('Electronics Department');
    expect(element.querySelector('thead')?.textContent).toContain('Stock Status');
  });

  it('shows low stock at 5 and in stock above 5', async () => {
    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    component.products = [
      { id: 1, product: 'Low', price: '1', Stock: 5 },
      { id: 2, product: 'Available', price: '1', Stock: 6 },
      { id: 3, product: 'Empty', price: '1', Stock: 0 },
    ];
    fixture.detectChanges();
    await fixture.whenStable();

    const rows = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr'));
    expect(rows.map(row => row.querySelectorAll('td')[5].textContent?.trim()))
      .toEqual(['Low Stock', 'In Stock', 'Out of Stock']);
  });
});
