import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  cartService = inject(CartService);

  add() {
    this.cartService.addProduct();
  }

  remove() {
    this.cartService.removeProduct();
  }

}