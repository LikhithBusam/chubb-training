
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  constructor(public cartService: CartService) {}

  increaseQuantity(productId: number): void {

    this.cartService.increaseQuantity(productId);

  }

  decreaseQuantity(productId: number): void {

    this.cartService.decreaseQuantity(productId);

  }

  removeProduct(productId: number): void {

    this.cartService.removeFromCart(productId);

  }

  clearCart(): void {

    this.cartService.clearCart();

  }

}
