import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [DecimalPipe],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  private readonly discountService = inject(Discount);

  readonly price = 2000;
  readonly finalPrice = signal(this.price);

  calculateFinalPrice(): void {
    const discount = this.discountService.getDiscountPercentage();
    this.finalPrice.set(this.price * (1 - discount / 100));
  }
}
