import { Component, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-shoping-cart',
  styleUrl: './shoping-cart.css',
  templateUrl: './shoping-cart.html',
})
export class ShopingCart implements OnDestroy {
  cartCount = new BehaviorSubject<number>(0);
  user1?: Subscription;
  user2?: Subscription;
  user1Count: number | null = null;
  user2Count: number | null = null;
  messages: string[] = [];

  addProduct() {
    this.cartCount.next(this.cartCount.value + 1);
  }

  removeProduct() {
    if (this.cartCount.value > 0) {
      this.cartCount.next(this.cartCount.value - 1);
    }
  }

  subscribeUser1() {
    if (this.user1) {
      this.user1.unsubscribe();
      this.user1 = undefined;
      this.user1Count = null;
    } else {
      this.user1 = this.cartCount.subscribe(count => {
        this.user1Count = count;
        this.messages.push(`Subscriber 1: ${count}`);
        console.log('Subscriber 1:', count);
      });
    }
  }

  subscribeUser2() {
    if (this.user2) {
      this.user2.unsubscribe();
      this.user2 = undefined;
      this.user2Count = null;
    } else {
      this.user2 = this.cartCount.subscribe(count => {
        this.user2Count = count;
        this.messages.push(`Subscriber 2: ${count}`);
        console.log('Subscriber 2:', count);
      });
    }
  }

  ngOnDestroy() {
    this.user1?.unsubscribe();
    this.user2?.unsubscribe();
    this.cartCount.complete();
  }
}
