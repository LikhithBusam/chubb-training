
import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';

// Cart item structure
export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // Store cart items
  cartItems = signal<CartItem[]>([]);

  // Calculate total quantity of products
  cartCount = computed(() => {

    return this.cartItems().reduce(
      (total, item) => total + item.quantity,
      0
    );

  });

  // Calculate total cart price
  cartTotal = computed(() => {

    return this.cartItems().reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );

  });

  // Add product to cart
  addToCart(product: Product): void {

    this.cartItems.update(items => {

      const existingItem = items.find(
        item => item.product.id === product.id
      );

      if (existingItem) {

        return items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [...items, { product, quantity: 1 }];

    });

  }

  // Increase quantity
  increaseQuantity(productId: number): void {

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  }

  // Decrease quantity
  decreaseQuantity(productId: number): void {

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );

  }

  // Remove product from cart
  removeFromCart(productId: number): void {

    this.cartItems.update(items =>
      items.filter(item => item.product.id !== productId)
    );

  }

  // Clear entire cart
  clearCart(): void {

    this.cartItems.set([]);

  }

}
